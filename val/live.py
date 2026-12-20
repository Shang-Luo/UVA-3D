"""Real-time simulator adapter for the same policies used in validation."""

import numpy as np

from backend.engine import Command
from backend.model import HZ
from training.adapter import Adapter
from training.safety import _nominal, enforce


class LivePilot:
    """One recurrent state per WebSocket, with a separate row for each drone."""

    def __init__(self, scene, network, safety):
        self.network = network
        self.safety = safety
        self.hidden = None
        self.adapters = [Adapter(initial_yaw=d.yaw) for d in scene.drones]
        self.previous = np.zeros((len(self.adapters), 3), dtype=np.float32)
        self.targets = [None] * len(self.adapters)
        self.manual = [True] * len(self.adapters)

    def control(self, engine):
        if not engine.missions:
            if engine.need_control:
                engine.control({})
            return
        now = engine.tick / HZ
        drones = engine.control_state()["drones"]
        observations = []
        for i, (drone, mission) in enumerate(zip(drones, engine.missions, strict=True)):
            # As in training.env, a handover invalidates the old beacon and
            # velocity command but retains the actor's recurrent state.
            switched = self.targets[i] is not None and self.targets[i] != mission.target
            if switched:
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
        commands = {}
        for i, mission in enumerate(engine.missions):
            if not mission.manual:
                self.previous[i] = mission.velocity
                continue
            args = actions[i], observations[i], self.previous[i]
            self.previous[i] = enforce(*args)[1] if self.safety else _nominal(*args)
            commands[drones[i]["id"]] = Command(velocity=self.previous[i])
        if engine.need_control:
            engine.control(commands)
