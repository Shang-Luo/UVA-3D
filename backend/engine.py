import math

import numpy as np

from .geometry import World, rotation
from .model import HZ, Field, Identity, Model, Scene
from .planner import plan_leg
from .sensors import sample

DT = 1 / HZ
CONTROL_TICKS = HZ // 10


class Command(Model):
    velocity: tuple[float, float, float]
    message: str = Field(default="", max_length=256)


def limited(x, max_norm):
    return x / np.maximum(1, np.linalg.norm(x, axis=1, keepdims=True) / max_norm)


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
        self.readings = [{} for _ in cfg.drones]
        self.history = [{} for _ in cfg.drones]
        self.messages = ["HELLO " + name for name in self.world.ids]
        self.vision = None
        self.commands = None
        self.contact = self.world.collision(self.pos, self.pos, self.rot, self.rot)
        self.plan = []
        self.blocked = False
        self.plan_target()
        sample(self)

    def plan_target(self):
        if self.cfg.algorithm == "avoid" and self.cfg.waypoints and not self.contact:
            self.plan = plan_leg(self.world, self.pos, self.cfg.waypoints[self.target])
            self.turn = 1
            self.blocked = not self.plan

    def control(self, commands: dict[Identity, Command]):
        if not set(commands).issubset(self.world.ids):
            raise ValueError("控制指令包含未知飞机")
        self.history = [{} for _ in self.cfg.drones]
        idle = Command(velocity=(0, 0, 0))
        self.commands = limited(
            np.clip([commands.get(k, idle).velocity for k in self.world.ids], -12, 12),
            12,
        )
        self.messages = [commands.get(k, idle).message for k in self.world.ids]

    def guidance(self):
        if self.cfg.algorithm == "custom":
            if self.commands is None:
                raise ValueError("等待算法控制指令")
            return self.commands
        if self.cfg.algorithm == "hover" or not self.cfg.waypoints or self.finished:
            return np.zeros_like(self.pos)
        avoiding = self.cfg.algorithm == "avoid"
        goal = self.plan[self.turn] if avoiding else self.cfg.waypoints[self.target]
        errors = goal - self.pos + self.starts - self.starts[0]
        if (np.linalg.norm(errors, axis=1) < (0.12 if avoiding else 0.24)).all():
            if avoiding and self.turn + 1 < len(self.plan):
                self.turn += 1
                return np.zeros_like(self.pos)
            self.target += 1
            if self.target == len(self.cfg.waypoints):
                if not self.cfg.loop:
                    self.finished = True
                    return np.zeros_like(self.pos)
                self.target = 0
            self.plan_target()
        # Limit the approach speed so turns stay inside the planned clearance.
        cruise = min(3.0, self.cfg.cruise) if avoiding else self.cfg.cruise
        return limited(errors * 1.35, cruise)

    def advance(self):
        if self.contact or self.blocked or self.finished:
            return False
        desired = self.guidance()
        if self.blocked:
            return False
        # Velocity-controlled point dynamics with acceleration and attitude limits.
        acc = limited((desired - self.vel) * 4.0, 5.5)
        vel = self.vel + acc * DT
        pos = self.pos + (vel + self.vel) * (0.5 * DT)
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
        rot = rotation(rpy)
        self.contact = self.world.collision(self.pos, pos, self.rot, rot)
        if self.contact:
            return False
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
        if self.tick % CONTROL_TICKS == 0:
            self.commands = None
        return True

    def snapshot(self, inspect="", selected=""):
        ask = (
            self.cfg.algorithm == "custom"
            and self.commands is None
            and not self.contact
        )
        drones = []
        for i, name in enumerate(self.world.ids):
            d = dict(
                id=name,
                position=self.pos[i].tolist(),
                velocity=self.vel[i].tolist(),
                rpy=self.rpy[i].tolist(),
                battery=round(self.battery[i], 2),
            )
            if ask:
                d["sensors"] = self.readings[i]
                d["samples"] = self.history[i]
            drones.append(d)
        result = dict(
            time=self.tick / HZ,
            tick=self.tick,
            physicsHz=HZ,
            controlTicks=CONTROL_TICKS,
            drones=drones,
            target=self.target,
            contact=self.contact,
            finished=self.finished,
            blocked=self.blocked,
            plan=self.plan,
            needControl=ask,
            vision=self.vision,
        )
        if inspect and selected in self.world.ids:
            result["detail"] = (
                self.vision
                if inspect == "vision"
                else self.readings[self.world.ids.index(selected)].get(inspect)
            )
        return result
