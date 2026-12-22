"""Real-time simulator adapter for the same policies used in validation."""

import numpy as np

from backend.engine import Command
from backend.model import HZ
from training.adapter import Adapter
from training.brake import Brake
from training.env import SPEED
from training.safety import _desired, _nominal, enforce


class LivePilot:
    """One recurrent state per WebSocket, with a separate row for each drone."""

    def __init__(self, scene, network, safety):
        self.network = network
        self.acceleration = network.acceleration
        self.velocity40 = getattr(network, "velocity40", False)
        if self.acceleration and (len(scene.drones) != 1 or not scene.waypoints):
            raise ValueError("加速度模型需要单架无人机和至少一个航点")
        self.safety = safety and not self.acceleration
        self.hidden = None
        self.adapters = [
            Adapter(
                initial_yaw=d.yaw,
                acceleration=self.acceleration,
                velocity40=self.velocity40,
            )
            for d in scene.drones
        ]
        self.previous = np.zeros((len(self.adapters), 3), dtype=np.float32)
        self.brakes = [Brake() for _ in self.adapters]
        self.targets = [None] * len(self.adapters)
        self.manual = [True] * len(self.adapters)

    @property
    def direct_command(self):
        return self.previous if self.acceleration else None

    def control(self, engine):
        if not engine.missions:
            if engine.need_control:
                engine.control({})
            return
        now = engine.tick / HZ
        drones = engine.control_state()["drones"]
        observations = []
        for i, (drone, mission) in enumerate(zip(drones, engine.missions, strict=True)):
            # Retain acceleration across transit beacons, clear it for landing.
            # Neither action type resets the actor's recurrent state here.
            switched = self.targets[i] is not None and self.targets[i] != mission.target
            clear_previous = (
                not mission.manual if self.acceleration or self.velocity40 else switched
            )
            if clear_previous:
                self.previous[i] = 0
            if drone["beacon"] is not None:
                drone["beacon"]["time"] = now
            observations.append(
                self.adapters[i].observe(
                    drone,
                    now,
                    self.previous[i],
                    switched=switched or (mission.manual and not self.manual[i]),
                )
            )
            self.targets[i], self.manual[i] = mission.target, mission.manual
        features = {
            k: np.stack([o.features[k] for o in observations])
            for k in observations[0].features
        }
        actions, self.hidden, _ = self.network.predict(
            features, self.hidden, record=False
        )
        if not np.isfinite(actions).all():
            raise ValueError("模型返回了无效的控制指令")
        if self.acceleration:
            # Hold the ENU vector across WebSocket calls, including short
            # step requests. Automatic flight owns the interval after landing.
            if engine.missions[0].manual:
                self.previous[0] = observations[0].rotation @ actions[0]
            return
        commands = {}
        for i, mission in enumerate(engine.missions):
            if not mission.manual:
                self.previous[i] = 0 if self.velocity40 else mission.velocity
                self.brakes[i].active = False
                continue
            args = actions[i], observations[i], self.previous[i]
            if self.velocity40:
                target = _desired(actions[i], observations[i])
                if (
                    self.safety
                    and self.brakes[i].apply(actions[i] * SPEED, observations[i])[1]
                ):
                    target[:] = 0
                self.previous[i] = target
            else:
                self.previous[i] = enforce(*args)[1] if self.safety else _nominal(*args)
            commands[drones[i]["id"]] = Command(velocity=self.previous[i])
        if engine.need_control:
            engine.control(commands)
