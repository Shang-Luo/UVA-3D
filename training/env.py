"""Headless 10 Hz control with direct acceleration on the 200 Hz physics core.

No server, WebSocket, renderer or ML runtime is needed here. Actors only see the
batched features computed from Engine.control_state(). The mission and contact
events below are private reward/episode metadata.
"""

import math
from collections import deque

import numpy as np

from backend.engine import CONTROL_TICKS, MAX_ACCEL
from backend.model import HZ, Scene

from .adapter import Adapter, Observation
from .curriculum import STAGES, make_engine

NETWORK = ("lidar", "neighbors", "radio")
COLLISION_REWARD = -100.0


def goal_distance(state: Observation):
    # The platform takes over inside a landing disk at *any* altitude.
    # Reward horizontal approach, not a dive into the ground.
    if state.kind == "land":
        direction = state.rotation @ state.features["beacon"][:3]
        return state.distance * math.hypot(*direction[:2])
    return state.distance


def step_reward(
    before, after, previous, acceleration, clearance, passed, collision, manual
):
    """Reward progress within one beacon only. Costs never change the action."""
    if collision:
        return COLLISION_REWARD
    reward = 10.0 * passed
    if not manual:
        return reward
    reward -= 0.01
    if not passed and before.locked and after.locked and before.kind == after.kind:
        reward += 2 * (goal_distance(before) - goal_distance(after))
    if math.isfinite(clearance):
        reward -= 0.2 * min(1.0, max(0.0, (0.6 - clearance) / 0.6)) ** 2
    change = (acceleration - previous) / MAX_ACCEL
    return reward - 0.02 * (change @ change)


class Env:
    """One single-aircraft episode. Inputs are FLU net acceleration in m/s².

    Delay (integer control frames) and drop probability apply to the 10 Hz
    LiDAR, peer, radio and beacon packet per drone. High-rate onboard measurements
    remain live. Blackout is a separate per-step explicit beacon loss at reception.
    """

    def __init__(
        self,
        stage=STAGES[0],
        max_steps=600,
        delay=0,
        drop=0.0,
        blackout=0.0,
        *,
        scene: Scene | None = None,
    ):
        if stage not in STAGES:
            raise ValueError(f"未知课程 {stage!r}")
        if not isinstance(max_steps, int) or max_steps <= 0:
            raise ValueError("max_steps 必须是正整数")
        if not isinstance(delay, int) or delay < 0:
            raise ValueError("delay 必须是非负整数")
        if not (0 <= drop <= 1 and 0 <= blackout <= 1):
            raise ValueError("drop 和 blackout 必须是 0 到 1 的概率")
        self.stage, self.scene, self.max_steps = stage, scene, max_steps
        self.unshielded = True
        self.delay, self.drop, self.blackout = delay, drop, blackout
        self._finished = True

    @property
    def time(self):
        return self.engine.tick / HZ

    def reset(self, seed: int):
        self.engine = make_engine(self.stage, seed, self.scene)
        self.ids = tuple(self.engine.world.ids)
        self.n = len(self.ids)
        self.steps = 0
        self._finished = False
        # Keep fault and geometry RNG streams independent for paired comparisons.
        self.rng = np.random.default_rng([seed, 1])
        self.previous = np.zeros((self.n, 3), dtype=np.float32)
        self.adapters = [Adapter() for _ in self.ids]
        self._queues = [deque() for _ in self.ids]
        self.valid = self._manual()
        return self._observe(np.zeros(self.n, dtype=bool))

    def _manual(self):
        return np.array([m.manual for m in self.engine.missions[: self.n]], dtype=bool)

    def _deliver(self, i, drone, switched):
        """Retain original sample times, including on delayed deliveries."""
        if drone["beacon"] is not None:
            drone["beacon"]["time"] = self.time
        if not (self.delay or self.drop or self.blackout):
            return drone

        queue = self._queues[i]
        if switched:
            for packet in queue:
                packet.pop("beacon", None)  # Old leg still in flight.
        packet = {"beacon": drone.pop("beacon")}
        for group in ("samples", "sensors"):
            data = drone[group]
            packet[group] = {k: data.pop(k) for k in NETWORK if k in data}
        queue.append({} if self.rng.random() < self.drop else packet)
        if len(queue) > self.delay:
            arrived = queue.popleft()
            for group in ("samples", "sensors"):
                drone[group].update(arrived.get(group, {}))
            if "beacon" in arrived:
                drone["beacon"] = arrived["beacon"]
        if not self.valid[i] or self.rng.random() < self.blackout:
            drone["beacon"] = None
        return drone

    def _observe(self, switched):
        drones = self.engine.control_state()["drones"]
        self.states = [
            adapter.observe(
                self._deliver(i, drones[i], switched[i]),
                self.time,
                self.previous[i],
                switched=bool(switched[i]),
            )
            for i, adapter in enumerate(self.adapters)
        ]
        return {
            k: np.stack([s.features[k] for s in self.states])
            for k in self.states[0].features
        }

    def _progress(self):
        # Finite, non-looping routes. Last waypoint sets done instead of advancing
        # target. Counting index differences also catches multiple sub-tick events.
        return np.array(
            [m.target + int(m.done) for m in self.engine.missions[: self.n]]
        )

    def step(self, actions):
        if self._finished:
            raise RuntimeError("开始下一回合前请调用 reset(seed)")
        actions = np.asarray(actions, dtype=np.float32)
        if (
            actions.shape != (1, 3)
            or not np.isfinite(actions).all()
            or np.linalg.norm(actions) > MAX_ACCEL + 1e-5
        ):
            raise ValueError("动作必须为 [1, 3] 有限加速度，模长不超过 5.5 m/s²")

        engine, valid, before = self.engine, self.valid, self.states
        old_progress, previous = self._progress(), self.previous
        command = np.zeros_like(previous)
        clearance = np.full(self.n, np.inf, dtype=np.float32)
        if valid[0]:
            # Sample the sensor-derived rotation once per decision. Neither
            # obstacles nor the target distance can modify this vector.
            command[0] = before[0].rotation @ actions[0]
            if len(before[0].points):
                clearance[0] = np.linalg.norm(before[0].points, axis=1).min()
        executed = np.zeros_like(command)
        changed = False
        applied_ticks = 0
        for _ in range(CONTROL_TICKS):
            # Landing may begin between two decisions. Only the existing
            # landing / takeoff state machine owns those non-policy ticks.
            direct = command if engine.missions[0].manual and valid[0] else None
            if not engine.advance(acceleration=direct):
                break
            if direct is not None:
                # Audit actual physics input on every committed manual tick.
                # A collision can reject the very first tick of a command.
                executed[:] = engine.acc
                applied_ticks += 1
                changed |= not np.array_equal(executed, command)
        self.steps += 1

        passed = self._progress() - old_progress
        switched = passed > 0
        self.valid = self._manual()
        self.previous = executed.copy()
        self.previous[~self.valid] = 0
        obs = self._observe(switched | (self.valid & ~valid))

        collision = ""
        if engine.contact:
            collision = "ceiling" if engine.contact[1] == "禁飞高度" else "obstacle"
        finished = np.array([m.done for m in engine.missions[: self.n]], dtype=bool)
        success = not collision and bool(finished.all())
        terminated = bool(collision or success or engine.blocked)
        interrupted = not terminated and any(
            s.interrupted for i, s in enumerate(self.states) if self.valid[i]
        )
        timeout = not (terminated or interrupted) and self.steps >= self.max_steps
        truncated = interrupted or timeout
        self._finished = terminated or truncated

        rewards = np.array(
            [
                step_reward(
                    before[i],
                    self.states[i],
                    previous[i],
                    command[i],
                    clearance[i],
                    int(passed[i]),
                    bool(collision),
                    valid[i],
                )
                for i in range(self.n)
            ],
            dtype=np.float32,
        )
        info = {
            "success": success,
            "finished": finished,
            "collision": collision,
            "collided": np.array([name in (engine.contact or ()) for name in self.ids]),
            "blocked": engine.blocked,
            "interrupted": interrupted,
            "timeout": timeout,
            "time": self.time + (1 / HZ if collision else 0),
            "passed": passed,
            "switched": switched,
            "valid": valid,
            "command": command,
            "executed": executed,
            "applied_ticks": applied_ticks,
            "velocity": engine.vel.copy(),
            "reason": ["acceleration_changed" if changed else ""],
            "clearance": clearance,
        }
        return obs, rewards, terminated, truncated, info
