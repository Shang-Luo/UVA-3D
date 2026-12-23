import math

import numpy as np

from .beacon import Navigator
from .geometry import REST_HEIGHT, World, rotation
from .mission import Mission, broadcast, next_target
from .model import HZ, Field, Identity, Model, Scene
from .observations import beacon_data, body_points, observation
from .sensors import sample

DT = 1 / HZ
CONTROL_TICKS = HZ // 10
MAX_ACCEL = 5.5


class Command(Model):
    velocity: tuple[float, float, float]
    message: str = Field(default="", max_length=256)


def limited(x, max_norm):
    return x / np.maximum(1, np.linalg.norm(x, axis=1, keepdims=True) / max_norm)


def limit_ascent(acc, vz, headroom):
    """Reserve braking distance without exceeding the total acceleration budget."""
    # With next vertical speed u, leave u²/(2b) plus 0.25 s of headroom
    # after this step's trapezoidal displacement (vz + u) * DT / 2.
    brake = 4.0
    margin = brake * (0.25 + DT / 2)
    distance = np.maximum(0, headroom - vz * (DT / 2))
    speed = np.sqrt(margin**2 + 2 * brake * distance) - margin
    bound = np.maximum(-brake, (speed - vz) / DT)
    adjust = acc[:, 2] > bound
    if adjust.any():
        acc[adjust, 2] = bound[adjust]
        # Give braking priority over a simultaneous hard lateral turn.
        lateral = np.sqrt(MAX_ACCEL**2 - bound[adjust] ** 2)
        acc[adjust, :2] = limited(acc[adjust, :2], lateral[:, None])


class Engine:
    def __init__(self, cfg: Scene):
        self.cfg = cfg
        self.world = World(cfg)
        self.tick = 0
        self.target = 0
        self.finished = False
        self.starts = np.array([d.start for d in cfg.drones], float)
        self.pos = self.starts.copy()
        self.vel = np.zeros_like(self.pos)
        self.acc = np.zeros_like(self.pos)
        self.gyro = np.zeros_like(self.pos)
        self.rpy = np.zeros_like(self.pos)
        self.rpy[:, 2] = [d.yaw for d in cfg.drones]
        self.rot = rotation(self.rpy)
        self.battery = np.array([d.battery for d in cfg.drones], float)
        self.lidar_offsets = np.zeros_like(self.pos)
        self.readings = [{} for _ in cfg.drones]
        self.history = [{} for _ in cfg.drones]
        self.messages = ["HELLO " + name for name in self.world.ids]
        self.vision = None
        self.commands = None
        self.pilot = None
        # New velocity courses score a ceiling strike instead of letting the
        # legacy ascent governor invisibly brake an unassisted policy.
        self.ceiling_collision = False
        self._view_scan = None
        self.contact = self.world.collision(self.pos, self.pos, self.rot, self.rot)
        self.plan = []
        self.ceiling_issue = cfg.ceiling_issue()
        self.blocked = bool(self.ceiling_issue)
        sample(self)
        self.nav = None
        self.missions = []
        if self.blocked or self.contact or not cfg.waypoints:
            return
        if cfg.algorithm == "beacon":
            self.nav = Navigator(
                cfg.cruise, REST_HEIGHT, cfg.ceiling.limit - self.starts[0, 2]
            )
            self.navigate()
        else:
            self.missions = [
                Mission(cfg.waypoints, cfg.loop, cfg.ceiling.limit) for _ in cfg.drones
            ]
            self.update_missions()

    def broadcast(self, receiver):
        return broadcast(self.cfg.waypoints[self.target], receiver)

    def update_missions(self):
        for i, mission in enumerate(self.missions):
            previous = mission.target
            mission.update(
                self.pos[i],
                self.vel[i],
                self.tick,
                self.tick % CONTROL_TICKS == 0,
                self.readings[i],
                self.lidar_offsets[i],
            )
            if self.commands is not None and previous != mission.target:
                # A command for the old beacon must not steer the next leg.
                self.commands[i] = 0
            if mission.done:
                self.vel[i] = 0
        self.target = self.missions[0].target
        self.blocked = any(m.phase == "blocked" for m in self.missions)
        self.finished = all(m.done for m in self.missions)

    @property
    def need_control(self):
        return (
            self.cfg.algorithm == "custom"
            and self.commands is None
            and not (self.contact or self.finished or self.blocked)
            and (not self.missions or any(m.manual for m in self.missions))
        )

    def control_state(self):
        # No frame, configuration, world pose or mission state enters this object.
        return {
            "drones": [
                observation(
                    name,
                    self.readings[i],
                    self.history[i],
                    self.missions[i].signal(self.pos[i])
                    if self.missions and self.missions[i].manual
                    else None,
                    self.starts[i, 2],
                    self.lidar_offsets[i],
                )
                for i, name in enumerate(self.world.ids)
            ]
        }

    def navigate(self):
        nav = self.nav
        now = self.tick / HZ
        scan = self.readings[0]["lidar"]
        if scan["time"] != now and self.tick % CONTROL_TICKS:
            return
        signal = self.broadcast(self.pos[0])
        nav.fix(signal, now)
        if scan["time"] == now:
            nav.scan(body_points(scan, self.lidar_offsets[0]))
        if self.tick % CONTROL_TICKS:
            return
        if nav.fly(signal, now):
            index = next_target(self.target, len(self.cfg.waypoints), self.cfg.loop)
            if index is not None:
                self.target = index
                nav.lock(self.broadcast(self.pos[0]))
            else:
                self.finished = True
                self.vel[:] = 0
                if nav.phase != "landed":
                    nav.phase = "complete"
                nav.route = []
        self.blocked = nav.phase == "blocked"
        # Convert only for the spectator renderer, never fed into navigation.
        self.plan = (
            [self.pos[0].tolist()]
            + [
                (self.starts[0] + nav.route_position(node)).tolist()
                for node in nav.route[:-1]
            ]
            + [(self.starts[0] + nav.destination).tolist()]
            if nav.route
            else []
        )

    def control(self, commands: dict[Identity, Command]):
        if not self.need_control:
            raise ValueError("当前无需控制指令")
        if not set(commands).issubset(self.world.ids):
            raise ValueError("控制指令包含未知飞机")
        idle = Command(velocity=(0, 0, 0))
        self.commands = limited(
            np.clip([commands.get(k, idle).velocity for k in self.world.ids], -12, 12),
            12,
        )
        self.messages = [commands.get(k, idle).message for k in self.world.ids]

    def guidance(self):
        if self.nav:
            return self.nav.velocity[None, :]
        if self.cfg.algorithm == "custom":
            if self.need_control:
                raise ValueError("等待算法控制指令")
            desired = (
                self.commands.copy()
                if self.commands is not None
                else np.zeros_like(self.pos)
            )
            for i, mission in enumerate(self.missions):
                if not mission.manual:
                    desired[i] = mission.velocity
            return desired
        return np.zeros_like(self.pos)

    def advance(self, *, acceleration=None):
        """One physics tick. Direct ENU acceleration is internal to single-UAV
        policies. The public Python controller still accepts velocity only.
        """
        if self.contact or self.blocked or self.finished:
            return False
        if acceleration is not None:
            if (
                not self.need_control
                or len(self.missions) != 1
                or not self.missions[0].manual
            ):
                raise ValueError("加速度输入只适用于单机自主飞行阶段")
            acc = np.asarray(acceleration, dtype=float)
            if (
                acc.shape != self.vel.shape
                or not np.linalg.norm(acc) <= MAX_ACCEL + 1e-5
            ):
                raise ValueError("加速度必须为 [1, 3] 且模长不超过 5.5 m/s²")
        else:
            desired = self.guidance()
            acc = limited((desired - self.vel) * 4.0, MAX_ACCEL)
            if self.cfg.ceiling.enabled and not self.ceiling_collision:
                limit_ascent(
                    acc, self.vel[:, 2], self.cfg.ceiling.height - self.pos[:, 2]
                )
        if self.cfg.algorithm == "custom" and self.tick % CONTROL_TICKS == 0:
            # Bound sampling history even when automatic flight skips callbacks.
            self.history = [{} for _ in self.cfg.drones]
        vel = self.vel + acc * DT
        pos = self.pos + (vel + self.vel) * (0.5 * DT)
        if self.cfg.ceiling.enabled and (
            acceleration is not None or self.ceiling_collision
        ):
            # The unshielded training task treats ceiling crossings as contacts.
            above = pos[:, 2] > self.cfg.ceiling.height
            if above.any():
                self.contact = self.world.ids[int(above.argmax())], "禁飞高度"
                return False
        elif self.cfg.ceiling.enabled:
            # Bound floating-point drift at the plane.
            np.minimum(pos[:, 2], self.cfg.ceiling.height, out=pos[:, 2])
        yaw = self.rpy[:, 2]
        sy, cy = np.sin(yaw), np.cos(yaw)
        ref = np.column_stack(
            (
                (acc[:, 0] * sy - acc[:, 1] * cy) / 9.81,
                (acc[:, 0] * cy + acc[:, 1] * sy) / 9.81,
                np.where(
                    np.hypot(*vel[:, :2].T) > 0.2, np.arctan2(vel[:, 1], vel[:, 0]), yaw
                ),
            )
        )
        diff = (ref - self.rpy + math.pi) % (2 * math.pi) - math.pi
        rates = np.clip(diff * 6.0, -1.8, 1.8)
        rpy = self.rpy + DT * rates
        # Resolve only a gentle, in-disk touchdown. Leave the entire swept
        # obstacle/rotor collision test active, including during lift-off.
        touchdowns = []
        for i, pilot in enumerate([self.nav] if self.nav else self.missions):
            if pilot.phase != "descending" or pos[i, 2] > REST_HEIGHT:
                continue
            signal = self.broadcast(pos[i]) if self.nav else pilot.signal(pos[i])
            if (
                np.linalg.norm(vel[i]) < 0.35
                and math.hypot(*signal.relative[:2]) <= signal.radius
            ):
                pos[i, 2] = math.nextafter(REST_HEIGHT, math.inf)
                vel[i] = 0
                acc[i] = 0
                rates[i] = 0
                rpy[i, :2] = 0
                touchdowns.append(pilot)
        rot = rotation(rpy)
        self.contact = self.world.collision(self.pos, pos, self.rot, rot)
        if self.contact:
            return False
        for pilot in touchdowns:
            pilot.touchdown((self.tick + 1) / HZ)
        # Body angular rates for ZYX Euler angles.
        a, b = self.rpy[:, :2].T
        u, v, w = rates.T
        self.gyro = np.column_stack(
            (
                u - w * np.sin(b),
                v * np.cos(a) + w * np.sin(a) * np.cos(b),
                -v * np.sin(a) + w * np.cos(a) * np.cos(b),
            )
        )
        self.pos, self.vel, self.acc, self.rpy, self.rot = pos, vel, acc, rpy, rot
        self.battery = np.maximum(
            0, self.battery - DT * (0.04 + 0.008 * np.linalg.norm(vel, axis=1))
        )
        self.tick += 1
        sample(self)
        if self.nav:
            self.navigate()
        elif self.missions:
            self.update_missions()
        if self.tick % CONTROL_TICKS == 0:
            self.commands = None
        return True

    def controller_frame(self):
        """Public custom protocol. Inspection keys cannot expand the payload."""
        result = {
            "needControl": self.need_control,
            "finished": self.finished,
            "blocked": self.blocked,
            "contact": bool(self.contact),
        }
        if self.need_control:
            result["control"] = self.control_state()
        return result

    def snapshot(self, inspect="", selected=""):
        """Spectator data for rendering. Only control is forwarded to Python."""
        drones = []
        for i, name in enumerate(self.world.ids):
            d = {
                "id": name,
                "position": self.pos[i].tolist(),
                "velocity": self.vel[i].tolist(),
                "rpy": self.rpy[i].tolist(),
                "battery": round(self.battery[i], 2),
            }
            if self.missions:
                mission = self.missions[i]
                d["mission"] = {
                    "target": mission.target,
                    "phase": mission.phase,
                    **beacon_data(mission.signal(self.pos[i])),
                }
            drones.append(d)
        result = {
            "time": self.tick / HZ,
            "tick": self.tick,
            "physicsHz": HZ,
            "controlTicks": CONTROL_TICKS,
            "drones": drones,
            "target": self.target,
            "contact": self.contact,
            "finished": self.finished,
            "blocked": self.blocked,
            "plan": self.plan,
            "needControl": self.need_control and self.pilot is None,
            "vision": self.vision,
        }
        if self.ceiling_issue:
            result["blockedReason"] = self.ceiling_issue
        if result["needControl"]:
            result["control"] = self.control_state()
        if self.nav:
            signal = self.broadcast(self.pos[0])
            result["beacon"] = {
                "phase": self.nav.phase,
                "relative": signal.relative,
                "kind": signal.kind,
                "radius": signal.radius,
                "points": self.nav.pending,
                "count": len(self.nav.points),
            }
            self.nav.pending = []
        # Send the selected aircraft's latest real acquisition once to the
        # spectator, even if the inspector is displaying a different sensor.
        # The origin is never part of controller_frame() or control_state().
        index = self.world.ids.index(selected) if selected in self.world.ids else 0
        lidar = self.readings[index].get("lidar")
        key = (index, lidar["time"]) if lidar else None
        if lidar and key != self._view_scan:
            result["scan"] = {"id": self.world.ids[index], **lidar}
        self._view_scan = key
        if inspect and selected in self.world.ids:
            result["detail"] = (
                self.vision
                if inspect == "vision"
                else self.readings[index].get(inspect)
            )
        return result
