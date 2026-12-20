"""Custom Python sees only the receiver's observations at the control boundary."""

import json
import runpy
import unittest
from pathlib import Path

import numpy as np

from backend.engine import Engine
from backend.main import handle
from backend.model import Aircraft, Obstacle, Waypoint, demo

EXAMPLES = Path(__file__).resolve().parents[1] / "examples"


def start(cfg, view=False):
    cfg.algorithm = "custom"
    engine, raw = handle(None, json.dumps({"scene": cfg.model_dump()}), view)
    return engine, json.loads(raw)


def send(engine, frame, step):
    request = {"steps": 20}
    if frame["needControl"]:
        request["commands"] = step(frame["control"])
    _, raw = handle(engine, json.dumps(request))
    return json.loads(raw)


class AlgorithmTests(unittest.TestCase):
    def test_python_step_receives_ten_control_windows_per_second(self):
        step = runpy.run_path(str(EXAMPLES / "patrol.py"))["step"]
        cfg = demo("grid")
        engine, frame = start(cfg)
        for n in range(10):
            self.assertTrue(frame["needControl"])
            self.assertEqual(engine.tick, 20 * n)
            drone = frame["control"]["drones"][0]
            self.assertEqual(len(drone["samples"]["imu"]), 20 if n else 1)
            self.assertNotIn("lidar", drone["samples"])
            self.assertEqual(drone["sensors"]["lidar"]["time"], n / 10)
            frame = send(engine, frame, step)
        self.assertEqual(engine.tick, 200)
        self.assertFalse(frame["contact"])
        self.assertGreater(engine.pos[0, 0], 0.5)

    def test_spectator_scan_is_independent_of_controller_and_inspector(self):
        cfg = demo("grid")
        cfg.drones = [
            Aircraft(id="A", start=(1, 2, 3)),
            Aircraft(id="B", start=(8, 2, 3)),
        ]
        engine, first = start(cfg, view=True)
        self.assertEqual(first["scan"]["id"], "A")
        self.assertEqual(first["scan"]["time"], 0)
        self.assertEqual(first["scan"]["origin"][:2], [1, 2])
        self.assertTrue(first["scan"]["points"])
        self.assertNotIn("scan", first["control"])
        self.assertNotIn("scan", engine.snapshot("imu", "A"))
        switched = engine.snapshot("imu", "B")
        self.assertEqual(switched["scan"]["id"], "B")
        self.assertEqual(switched["scan"]["origin"][:2], [8, 2])
        self.assertEqual(switched["detail"], engine.readings[1]["imu"])
        self.assertIn("scan", engine.snapshot("", "A"))
        self.assertNotIn("scan", engine.controller_frame())
        engine.control({})
        for _ in range(20):
            engine.advance()
        self.assertEqual(engine.snapshot()["scan"]["time"], 0.1)
        cfg.drones[0].sensors["lidar"].enabled = False
        _, no_lidar = start(cfg, view=True)
        self.assertNotIn("scan", no_lidar)

    def test_control_allowlist_for_latest_history_and_inspector(self):
        cfg = demo("grid")
        cfg.vision.enabled = True
        cfg.drones[0].start = (163, -55, 6.5)
        cfg.waypoints = [(175, -56, 4), (152, 63, 11)]
        for sensor in cfg.drones[0].sensors.values():
            sensor.enabled = True
        engine, _ = start(cfg)
        for name in ("vision", "gps", "lidar", "baro"):
            request = json.dumps({"inspect": name, "selected": "UAV-01"})
            _, raw = handle(engine, request)
            frame = json.loads(raw)
            self.assertEqual(
                set(frame), {"control", "needControl", "finished", "contact", "blocked"}
            )
            _, raw = handle(engine, request, view=True)
            view = json.loads(raw)
            self.assertIn("detail", view)
            self.assertEqual(view["drones"][0]["position"], [163, -55, 6.5])
            self.assertEqual(frame["control"], view["control"])
            self.assertEqual(set(frame["control"]), {"drones"})
            d = frame["control"]["drones"][0]
            self.assertEqual(set(d), {"id", "beacon", "sensors", "samples"})
            self.assertEqual(
                d["beacon"],
                {"kind": "transit", "relative": [12, -1, -2.5], "radius": 0.4},
            )
            self.assertEqual(set(d["sensors"]["lidar"]), {"time", "points"})
            self.assertNotIn("vision", d["sensors"])
            for key, allowed in [
                ("gps", {"time", "velocity"}),
                ("baro", {"time", "relativeHeight"}),
            ]:
                for sample in [d["sensors"][key], *d["samples"][key]]:
                    self.assertEqual(set(sample), allowed)
            self.assertEqual(d["sensors"]["baro"]["relativeHeight"], 0)
            # Directly downward ray starts 0.13 m above the body centre.
            self.assertIn([0, 0, -6.5], d["sensors"]["lidar"]["points"])
        for _ in range(2):
            frame = send(engine, frame, lambda _: {"UAV-01": {"velocity": [0, 0, 1]}})
        d = frame["control"]["drones"][0]
        self.assertNotIn("position", d["samples"]["gps"][0])
        self.assertGreater(d["sensors"]["baro"]["relativeHeight"], 0)
        self.assertTrue(
            all(set(s) == {"time", "relativeHeight"} for s in d["samples"]["baro"])
        )

    def test_translation_and_hidden_route_do_not_change_observations(self):
        cfg = demo("grid")
        cfg.waypoints = [(1, 4, 3), (4, 8, 5)]
        cfg.drones[0].start = (1, 1, 3)
        cfg.drones[0].sensors["gps"].enabled = True
        cfg.vision.enabled = True
        cfg.obstacles = [
            Obstacle(id="invisible", kind="box", x=-145, y=0, w=2, d=3, h=1)
        ]
        first = start(cfg)[1]["control"]
        cfg.waypoints = [(85, -72, 3)]
        cfg.cruise = 9
        cfg.loop = False
        cfg.drones[0].battery = 42
        cfg.obstacles = []
        cfg.drones[0].start = (85, -75, 3)
        self.assertEqual(start(cfg)[1]["control"], first)

    def test_stale_scan_remains_in_body_frame_at_acquisition(self):
        cfg = demo("grid")
        cfg.drones[0].sensors["lidar"].hz = 5
        engine, frame = start(cfg)
        old = frame["control"]["drones"][0]["sensors"]["lidar"]
        second = send(engine, frame, lambda _: {"UAV-01": {"velocity": [2, 0, 1]}})
        self.assertEqual(old, second["control"]["drones"][0]["sensors"]["lidar"])
        self.assertGreater(engine.pos[0, 0], 0)

    def test_multiple_receivers_have_independent_signals_and_relative_peers(self):
        cfg = demo("grid")
        cfg.algorithm = "custom"
        cfg.drones = [
            Aircraft(id="A", start=(3, 4, 3), yaw=0),
            Aircraft(id="B", start=(7, 4, 3), yaw=0),
        ]
        cfg.waypoints = [
            (3, 4, 3),
            Waypoint(kind="land", position=(5, 6, 0), radius=0.7),
        ]
        e = Engine(cfg)
        a, b = e.control_state()["drones"]
        self.assertEqual(
            a["beacon"], {"kind": "land", "relative": [2, 2, -3], "radius": 0.7}
        )
        self.assertEqual(b["beacon"]["relative"], [-4, 0, 0])
        np.testing.assert_allclose(
            a["sensors"]["neighbors"]["peers"][0]["position"], [4, 0, 0]
        )

    def test_waypoint_example_advances_and_stops_at_a_return(self):
        cfg = demo("grid")
        cfg.waypoints = [(0, 0, 4.8), (0, 6, 4.8)]
        cfg.loop = False
        cfg.obstacles = [Obstacle(id="wall", kind="box", x=0, y=3, w=6, d=1, h=7)]
        engine, frame = start(cfg)
        step = runpy.run_path(str(EXAMPLES / "waypoint.py"))["step"]
        for _ in range(75):
            frame = send(engine, frame, step)
        commands = step(frame["control"])
        self.assertEqual(commands["UAV-01"]["message"], "前方有障碍")
        self.assertEqual(commands["UAV-01"]["velocity"], [0, 0, 0])
        self.assertEqual(engine.target, 1)
        self.assertGreater(engine.pos[0, 1], 0)
        self.assertLess(engine.pos[0, 1], 1.8)
        self.assertFalse(frame["contact"])
