"""Run user-facing examples at the actual WebSocket control boundary."""

import json
import runpy
import unittest
from pathlib import Path

from backend.main import handle
from backend.model import Obstacle, demo

EXAMPLES = Path(__file__).resolve().parents[1] / "examples"


def start(cfg):
    cfg.algorithm = "custom"
    engine, raw = handle(None, json.dumps({"scene": cfg.model_dump()}))
    return engine, json.loads(raw)


def step_input(cfg, frame):
    return dict(
        **frame,
        dt=frame["controlTicks"] / frame["physicsHz"],
        obstacles=[obj.model_dump() for obj in cfg.obstacles],
        loop=cfg.loop,
        cruise=cfg.cruise,
        waypoints=cfg.waypoints,
        waypointDetails=[
            {"kind": "transit", "position": w, "radius": 0.4} for w in cfg.waypoints
        ],
    )


class AlgorithmTests(unittest.TestCase):
    def test_python_step_receives_ten_control_windows_per_second(self):
        step = runpy.run_path(str(EXAMPLES / "patrol.py"))["step"]
        cfg = demo("grid")
        engine, frame = start(cfg)
        for n in range(10):
            self.assertTrue(frame["needControl"])
            self.assertEqual(frame["tick"], 20 * n)
            self.assertEqual(frame["time"], n / 10)
            drone = frame["drones"][0]
            self.assertEqual(len(drone["samples"]["imu"]), 20 if n else 1)
            self.assertNotIn("lidar", drone["samples"])
            self.assertEqual(drone["sensors"]["lidar"]["time"], n / 10)
            commands = step(step_input(cfg, frame))
            engine, raw = handle(
                engine, json.dumps({"commands": commands, "steps": 40})
            )
            frame = json.loads(raw)
        self.assertEqual(frame["tick"], 200)
        self.assertEqual(frame["time"], 1)
        self.assertIsNone(frame["contact"])
        self.assertGreater(frame["drones"][0]["position"][0], 0.5)

    def test_waypoint_example_advances_and_stops_at_a_return(self):
        cfg = demo("grid")
        cfg.waypoints = [(0, 0, 4.8), (0, 6, 4.8)]
        cfg.loop = False
        cfg.obstacles = [Obstacle(id="wall", kind="box", x=0, y=3, w=6, d=1, h=7)]
        engine, frame = start(cfg)
        step = runpy.run_path(str(EXAMPLES / "waypoint.py"))["step"]
        for _ in range(75):
            # All steering uses the callback input, including the most recent LiDAR scan.
            commands = step(step_input(cfg, frame))
            engine, raw = handle(
                engine, json.dumps({"commands": commands, "steps": 20})
            )
            frame = json.loads(raw)
        self.assertEqual(commands["UAV-01"]["message"], "前方有障碍")
        self.assertEqual(commands["UAV-01"]["velocity"], [0, 0, 0])
        self.assertGreater(engine.pos[0, 1], 0)
        self.assertLess(engine.pos[0, 1], 1.8)
        self.assertIsNone(frame["contact"])
