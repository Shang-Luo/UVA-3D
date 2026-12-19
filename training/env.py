"""Headless 10 Hz control over the unchanged 200 Hz FastAPI simulator core.

No server, WebSocket, renderer or ML runtime is needed here. Actors only see the
batched features computed from Engine.control_state(). The mission and contact
events below are private reward/episode metadata.
"""

import math
from collections import deque

import numpy as np

from backend.engine import CONTROL_TICKS, Command
from backend.model import HZ, Scene

from .adapter import Adapter, Observation
from .curriculum import STAGES, make_engine
from .safety import MAX_XY, MAX_Z, enforce, nominal_only

SPEED = np.array([MAX_XY, MAX_XY, MAX_Z], dtype=np.float32)
NETWORK = ("lidar", "neighbors", "radio")
D_STAGES = STAGES[STAGES.index("forest"):]
D_COLLISION_REWARD = -100.0


def step_reward(
    before: Observation,
    after: Observation,
    previous,
    command,
    executed,
    clearance,
    passed: int,
    collision: bool,
    manual: bool,
    *,
    unshielded: bool = False,
) -> float:
    """No progress across missing beacons or a goal change, even of the same kind."""
    if collision and unshielded:
        # The terminal cost replaces every other term, including waypoint bonuses.
        return D_COLLISION_REWARD
    reward = -30.0 if collision else 10.0 * passed
    if not manual:
        # Still deliver a platform-confirmed landing bonus or collision penalty.
        return reward
    reward -= 0.01
    if not passed and before.locked and after.locked:
        reward += 2 * (before.distance - after.distance)
    if math.isfinite(clearance):
        reward -= 0.2 * min(1.0, max(0.0, (0.6 - clearance) / 0.6)) ** 2
    change = (executed - previous) / SPEED
    correction = (command - executed) / SPEED
    return reward - 0.02 * (change @ change) - 0.05 * (correction @ correction)


class Env:
    """One episode at a time. Axes are [policy drone, ...], excluding scripted peers.

    Delay (integer control frames) and drop probability apply to the 10 Hz
    LiDAR, peer, radio and beacon packet per drone. High-rate onboard measurements
    remain live. Blackout is a separate per-step explicit beacon loss at reception.
    """

    def __init__(
        self,
        stage="empty",
        max_steps=600,
        delay=0,
        drop=0.0,
        blackout=0.0,
        *,
        scene: Scene | None = None,
        experiment_d=False,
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
        self.unshielded = experiment_d and stage in D_STAGES
        self.delay, self.drop, self.blackout = delay, drop, blackout
        self._finished = True

    @property
    def time(self):
        return self.engine.tick / HZ

    def reset(self, seed: int):
        self.engine = make_engine(self.stage, seed, self.scene)
        self.ids = tuple(
            self.engine.world.ids[:1]
            if self.stage == "scripted"
            else self.engine.world.ids
        )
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
        if self.stage == "scripted":
            self._peer = drones[-1]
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

    def _dispatch(self, executed):
        if not self.engine.need_control:
            return
        commands = {name: Command(velocity=v) for name, v in zip(self.ids, executed)}
        if self.stage == "scripted" and self._peer["beacon"] is not None:
            # A non-cooperative peer follows its own ENU beacon at up to 1.75 m/s.
            r = np.asarray(self._peer["beacon"]["relative"])
            commands[self._peer["id"]] = Command(
                velocity=r * min(1, 1.75 / max(np.linalg.norm(r), 1e-6))
            )
        self.engine.control(commands)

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
        if actions.shape != (self.n, 3) or not np.isfinite(actions).all():
            raise ValueError(f"速度动作必须为 [{self.n}, 3] 有限数数组")

        engine, valid, before = self.engine, self.valid, self.states
        old_progress, previous = self._progress(), self.previous
        command, executed = np.zeros_like(previous), np.zeros_like(previous)
        reasons = [""] * self.n
        clearance = np.full(self.n, np.inf, dtype=np.float32)
        control = nominal_only if self.unshielded else enforce
        for i in range(self.n):
            if valid[i]:
                command[i], executed[i], reasons[i], clearance[i] = control(
                    actions[i], before[i], previous[i]
                )
            else:
                # Automatic descent, touchdown and lift-off are platform commands.
                command[i] = executed[i] = engine.missions[i].velocity
        self._dispatch(executed)
        for _ in range(CONTROL_TICKS):
            if not engine.advance():
                break
        self.steps += 1

        passed = self._progress() - old_progress
        switched = passed > 0
        self.valid = self._manual()
        self.previous = executed.copy()
        self.previous[switched] = 0  # Engine cancels the previous beacon's command.
        obs = self._observe(switched | (self.valid & ~valid))

        collision = ""
        if engine.contact:
            collision = "peer" if engine.contact[1] in engine.world.ids else "obstacle"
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
                    executed[i],
                    clearance[i],
                    int(passed[i]),
                    bool(collision),
                    valid[i],
                    unshielded=self.unshielded,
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
            "time": self.time,
            "passed": passed,
            "switched": switched,
            "valid": valid,
            "command": command,
            "executed": executed,
            "reason": reasons,
            "clearance": clearance,
        }
        return obs, rewards, terminated, truncated, info
