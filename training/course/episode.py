"""Single-aircraft episodes with separated policy, braking and scoring channels."""

import math
from collections import Counter, deque

import numpy as np

from backend.engine import CONTROL_TICKS

from ..brake import Brake
from ..env import SPEED, Env, goal_distance
from ..safety import _clearance, _desired
from .maps import Crossing, build
from .schedule import episode_spec


def reward_terms(
    before,
    after,
    previous,
    executed,
    clearance,
    passed,
    collision,
    manual,
    stalled,
    aux,
    total,
    version,
    intervention_cost,
    changed,
):
    if collision:
        return {"collision": -100.0}
    shaped = version == "R1"
    terms = Counter()
    for i in passed:
        if shaped and i == total - 1:
            terms["finish"] += 30.0
        elif shaped and i in aux:
            terms["guide"] += 4 / len(aux)
        else:
            terms["target"] += 10.0
    if manual:
        terms["time"] = -0.02 if shaped else -0.01
        if not passed and before.locked and after.locked and before.kind == after.kind:
            terms["progress"] = 2 * (goal_distance(before) - goal_distance(after))
        terms["clearance"] = -0.2 * min(1.0, max(0.0, (0.6 - clearance) / 0.6)) ** 2
        change = (executed - previous) / SPEED
        terms["change"] = -0.02 * float(change @ change)
        if shaped and stalled:
            terms["stall"] = -0.05
        if shaped and changed:
            terms["intervention"] = -intervention_cost
    return dict(terms)


def collision_source(contact):
    if not contact:
        return ""
    name = contact[1]
    if name.startswith("boundary-"):
        return "boundary"
    return {"地面": "ground", "禁飞高度": "ceiling"}.get(name, "obstacle")


class Episode(Env):
    def __init__(
        self,
        spec,
        *,
        max_steps=600,
        ego=40,
        experiment="T3",
        reward="base",
        intervention_cost=0.0,
        trace=False,
    ):
        lesson, case, seed, mirror, mode, source = spec
        p, self.aux = build(lesson, case, seed, mirror, mode, experiment)
        self.meta = {
            "lesson": lesson.name,
            "case": case,
            "seed": seed,
            "mirror": mirror,
            "mode": mode,
            "source": source,
            "field": 4 if experiment == "T0" else lesson.field,
            "helpers": len(self.aux),
        }
        self.on = mode in "AC"
        self.meta["layout_side"] = 1 if mirror else -1
        if case == "wall" and p.obstacles[0].y:
            self.meta["layout_side"] = 1 if p.obstacles[0].y < 0 else -1
        self.brake = Brake()
        self.crossing = Crossing(p)
        self.version = reward
        self.cost = intervention_cost
        self.terms = Counter()
        self.window = deque(maxlen=30)
        self.brake_distances = deque(maxlen=21)
        self.parking = self.dependent = False
        self.braking = self.longest = self.changed = self.modified = self.triggered = 0
        self.autonomous = self.platform_ticks = self.rejected = self.applied = 0
        self.lateral = 0.0
        self.closest = math.inf
        self.arrivals = []
        self.audit = [] if trace else None
        super().__init__(scene=p.scene(), max_steps=max_steps, velocity40=ego == 40)
        self.obs = self.reset(seed)
        self.engine.ceiling_collision = True

    def _fly_velocity(self, actions):
        # Controller I/O is a legal velocity setpoint. OFF skips the brake
        # entirely. The 200 Hz servo and manual/landing transitions still run.
        if actions.shape != (1, 3) or not np.isfinite(actions).all():
            raise ValueError("expected one finite FLU velocity action")
        obs = self.states[0]
        valid = bool(self.valid[0])
        self.body = actions[0] * SPEED if valid else np.zeros(3, np.float32)
        clearance = _clearance(obs.points, obs.peers)
        proposed = np.zeros_like(actions)
        reason = ""
        if valid:
            proposed[0] = _desired(actions[0], obs)
        cmd = proposed.copy()
        if self.on and valid:
            _, reason = self.brake.apply(self.body, obs)
            if reason:
                cmd[:] = 0
        else:
            self.brake.active = False
        self.sent = cmd[0].copy()
        self._dispatch(cmd)
        e = self.engine
        start = e.missions[0].target
        self.ticks = 0
        self.auto = 0
        self.dispatch_rejected = False
        for _ in range(CONTROL_TICKS):
            mission = e.missions[0]
            held = valid and mission.manual and start == mission.target
            takeover = not mission.manual
            if not e.advance():
                self.dispatch_rejected = bool(e.contact)
                break
            if held:
                self.ticks += 1
            if takeover:
                self.auto += 1
        if not self.ticks:
            cmd[:] = 0
        return proposed, cmd, [reason], np.array([clearance], np.float32)

    def step(self, action):
        e = self.engine
        pos = e.pos[0].copy()
        prev = self.previous[0].copy()
        old = self.states[0]
        target = e.missions[0].target
        obs, _, end, cut, info = super().step(action)
        self.obs = obs
        before_crossing = self.crossing.passed
        self.crossing.update(pos, e.pos[0])
        passed = range(target, target + int(info["passed"][0]))
        self.arrivals.extend([self.time] * len(passed))
        manual = bool(info["valid"][0])
        self.autonomous += int(manual)
        self.platform_ticks += self.auto
        self.applied += self.ticks
        self.rejected += int(self.dispatch_rejected)
        before = info["command"][0]
        executed = info["executed"][0]
        diff = float(np.linalg.norm(before - self.sent))
        if not self.on and diff:
            raise AssertionError("OFF changed a velocity")
        changed = diff > 0.05
        self.changed += int(changed)
        self.modified += int(diff > 0)
        if changed:
            if not self.braking:
                self.triggered += 1
                self.brake_distances.clear()
            self.brake_distances.append(goal_distance(old))
            self.braking += 1
            self.longest = max(self.longest, self.braking)
            if (
                self.braking > 20
                and not passed
                and self.valid[0]
                and self.brake_distances[0] - goal_distance(self.states[0]) < 0.05
            ):
                self.dependent = True
        else:
            self.braking = 0
        if not manual or passed or not self.valid[0] or self.auto or end:
            self.window.clear()
            self.braking = 0
        else:
            self.window.append(float(np.linalg.norm(e.pos[0] - pos)))
        stalled = len(self.window) == 30 and sum(self.window) < 0.3
        if (
            stalled
            and self.meta["case"] == "wall"
            and not before_crossing
            and e.pos[0, 0] < self.crossing.planes[0].x
        ):
            self.parking = True
        self.lateral = max(self.lateral, abs(float(e.pos[0, 1])))
        clearance = float(info["clearance"][0])
        self.closest = min(self.closest, clearance)
        terms = reward_terms(
            old,
            self.states[0],
            prev,
            executed,
            clearance,
            passed,
            e.contact,
            manual,
            stalled,
            self.aux,
            len(self.scene.waypoints),
            self.version,
            self.cost,
            changed,
        )
        self.terms.update(terms)
        reward = float(sum(terms.values()))
        info["modified"] = diff
        info["applied_ticks"] = self.ticks
        info["command_velocity"] = self.sent
        info["platform_ticks"] = self.auto
        # A zero-tick collision still receives its terminal penalty. Platform
        # actions have no Gaussian sample to train against.
        if self.audit is not None:
            self.audit.append(
                {
                    "t": self.time,
                    "position": e.pos[0].tolist(),
                    "velocity_enu": e.vel[0].tolist(),
                    "target": target,
                    "manual": manual,
                    "policy_flu": self.body.tolist(),
                    "policy_enu": before.tolist(),
                    "command_enu": self.sent.tolist(),
                    "executed_enu": executed.tolist() if self.ticks else None,
                    "applied_ticks": self.ticks,
                    "platform_ticks": self.auto,
                    "rejected": self.dispatch_rejected,
                    "reason": info["reason"][0],
                    "delta_mps": diff,
                    "terms": terms,
                }
            )
        return obs, np.array([reward], np.float32), end, cut, info

    def result(self, info):
        c = self.crossing
        complete = c.passed == len(c.planes)
        return dict(
            **self.meta,
            steps=self.steps,
            time=self.time,
            success=bool(info["success"] and complete),
            task_success=bool(info["success"]),
            crossed=bool(complete) if c.planes else bool(info["success"]),
            planes=c.passed,
            required=len(c.planes),
            side=c.side,
            wide=c.wide,
            collision=collision_source(self.engine.contact),
            contact=self.engine.contact[1] if self.engine.contact else "",
            timeout=bool(info["timeout"]),
            blocked=bool(info["blocked"]),
            interrupted=bool(info["interrupted"]),
            parked=bool(self.parking and info["timeout"]),
            arrivals=self.arrivals,
            autonomous=self.autonomous,
            changed=self.changed,
            modified=self.modified,
            triggers=self.triggered,
            longest_brake_s=self.longest / 10,
            dependent=self.dependent,
            applied_ticks=self.applied,
            platform_ticks=self.platform_ticks,
            rejected=self.rejected,
            clearance=self.closest if math.isfinite(self.closest) else None,
            lateral=self.lateral,
            reward=sum(self.terms.values()),
            terms=dict(self.terms),
        )


class AssessmentBatch:
    """Independent evaluation worlds. A worker's training slots stay untouched."""

    def __init__(self, specs, options, experiment, trace):
        self.worlds = [
            Episode(spec, experiment=experiment, **options, trace=trace)
            for spec in specs
        ]
        self.trace = trace

    def observations(self):
        return [world.obs for world in self.worlds]

    def step(self, actions, means):
        rows, running = [], []
        for world, action, mean in zip(self.worlds, actions, means, strict=True):
            obs, _, end, cut, info = world.step(action[None])
            if self.trace:
                world.audit[-1]["policy_mean"] = mean.tolist()
            if end or cut:
                row = world.result(info)
                failure = None
                if self.trace and not row["success"]:
                    failure = {
                        "row": row,
                        "scene": world.scene.model_dump(mode="json"),
                        "steps": world.audit,
                    }
                    self.trace = False
                rows.append((None, row, failure))
            else:
                running.append(world)
                rows.append((obs, None, None))
        self.worlds = running
        return rows


class CourseSlot:
    """Restore an unfinished simulator deterministically from its small action prefix."""

    def __init__(self, index, seed, config):
        self.slot = index
        self.seed = seed
        self.config = config
        saved = config.get("snapshots")
        self.restore = saved[index] if saved else None
        self.number = self.restore["number"] if saved else 0

    def reset(self):
        cfg = self.config
        self.review = self.restore["review"] if self.restore else cfg["review"]
        spec = episode_spec(
            cfg["lesson"],
            self.seed,
            self.slot,
            self.number,
            self.review,
            cfg["experiment"],
            cfg.get("isolated", False),
        )
        self.env = Episode(spec, experiment=cfg["experiment"], **cfg["options"])
        self.actions = []
        if self.restore:
            for action in self.restore["actions"]:
                _, _, end, cut, _ = self.env.step(action)
                if end or cut:
                    raise ValueError("episode replay diverged")
                self.actions.append(action)
            self.restore = None
        return self.env.obs

    def snapshot(self):
        return {"number": self.number, "actions": self.actions, "review": self.review}

    def step(self, action):
        self.actions.append(action.tolist())
        obs, r, end, cut, info = self.env.step(action)
        final = obs if cut else None
        row = trace = None
        if end or cut:
            row = dict(self.env.result(info), slot=self.slot, episode=self.number)
            if self.env.audit is not None:
                trace = {"row": row, "steps": self.env.audit}
            self.number += 1
            obs = self.reset()
        return obs, r, end, cut, info, final, row, trace
