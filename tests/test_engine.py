import json
import math
import unittest
from collections import Counter

import numpy as np
from pydantic import ValidationError

from backend.engine import Engine
from backend.geometry import sweep
from backend.main import handle
from backend.model import RATES, Aircraft, Obstacle, Scene, demo


class EngineTest(unittest.TestCase):
    def test_all_rates_and_payloads(self):
        cfg = demo("grid")
        cfg.drones.append(Aircraft(id="UAV-02", start=(-3, -1, 4.8)))
        for sensor in cfg.drones[0].sensors.values():
            sensor.enabled = True
        cfg.vision.enabled = True
        cfg.algorithm = "custom"
        cfg.drones[0].sensors["rgb"].directions = ["front", "left", "back", "down"]
        cfg.drones[0].sensors["depth"].directions = ["down"]
        e = Engine(cfg)
        self.assertEqual(e.readings[0]["radio"]["peers"][0]["message"], "HELLO UAV-02")
        ticks = Counter()
        for _ in range(200):
            if e.commands is None:
                e.control({})
            self.assertTrue(e.advance())
            for name, s in dict(**e.readings[0], vision=e.vision).items():
                if s["time"] == e.tick / 200:
                    ticks[name] += 1
        self.assertEqual(ticks, Counter(RATES))
        d = e.readings[0]
        self.assertAlmostEqual(d["alt"]["distance"], 4.8)
        self.assertAlmostEqual(d["tof"]["distance"]["down"], 4.8)
        self.assertIsNone(d["tof"]["distance"]["up"])
        np.testing.assert_allclose(d["imu"]["acceleration"], [0, 0, 9.80665])
        np.testing.assert_allclose(d["imu"]["gyro"], 0)
        self.assertEqual(d["flow"]["velocity"], [0, 0])
        self.assertEqual(d["radio"]["peers"][0]["message"], "")
        self.assertEqual(len(d["neighbors"]["peers"]), 1)
        self.assertAlmostEqual(d["uwb"]["peers"][0]["distance"], math.dist(*e.pos))
        self.assertAlmostEqual(d["baro"]["height"], 4.8)
        self.assertEqual(d["gps"]["position"], e.pos[0].tolist())
        self.assertEqual(len(d["mag"]["field"]), 3)
        self.assertEqual(len(e.vision["poses"]), 2)
        self.assertGreater(len(d["lidar"]["points"]), 100)
        self.assertEqual(np.shape(d["rgb"]["images"]["left"]), (24, 32, 3))
        self.assertEqual(len(d["rgb"]["images"]), 4)
        self.assertEqual(np.shape(d["depth"]["images"]["down"]), (24, 32))
        self.assertAlmostEqual(d["depth"]["images"]["down"][12][16], 4.8, delta=0.01)
        json.dumps(d, allow_nan=False)

    def test_ray_hits(self):
        cfg = demo("grid")
        cfg.drones = [Aircraft(start=(0, 0, 2), id="A", yaw=0)]
        cfg.obstacles = [
            Obstacle(kind="box", id="B", x=6, y=0, w=2, d=1, h=3),
            Obstacle(kind="column", id="C", x=0, y=4, w=4, d=4, h=5),
        ]
        dist = Engine(cfg).readings[0]["tof"]["distance"]
        self.assertEqual(dist["front"], 5)
        self.assertAlmostEqual(dist["left"], 2)
        self.assertIsNone(dist["right"])

    def test_continuous_collision(self):
        self.assertTrue(sweep((-9, 0, 0), (24, 0, 0), 0.2, 0.1, (0.01, 2)))
        self.assertTrue(sweep((0, 0, 3), (0, 0, -5), 0.25, 0.15))
        self.assertFalse(sweep((1.19, 1.19, 0), (0, 0, 0), 0.2, 0.2, (1, 1)))
        self.assertTrue(sweep((1.1, 1.1, 0), (0, 0, 0), 0.2, 0.2, (1, 1)))
        cfg = demo("grid")
        cfg.algorithm = "custom"
        cfg.drones = [
            Aircraft(start=(0, 0, 2), id="A", yaw=0),
            Aircraft(start=(4, 0, 2), id="B", yaw=0),
        ]
        e = Engine(cfg)
        self.assertEqual(
            e.world.collision(e.pos, e.pos[::-1], e.rot, e.rot), ("A", "B")
        )
        self.assertEqual(
            e.world.collision(e.pos, e.pos - (0, 0, 1.9), e.rot, e.rot), ("A", "地面")
        )
        cfg.obstacles = [
            Obstacle(kind="box", x=0.9, y=0.54, w=0.1, d=0.1, h=3, id="thin")
        ]
        # This obstacle used to graze a rotor on the old 1.92 m frame.
        self.assertIsNone(Engine(cfg).contact)
        cfg.obstacles[0].x = 0.45
        cfg.obstacles[0].y = 0.27
        self.assertEqual(Engine(cfg).contact, ("A", "thin"))
        cfg.obstacles[0].y = 0
        self.assertIsNone(Engine(cfg).contact)

    def test_custom(self):
        cfg = demo()
        cfg.drones.append(Aircraft(id="UAV-02", start=(-3, -1, 3)))
        cfg.algorithm = "custom"
        e, f = handle(Engine(cfg), json.dumps({"steps": 10}))
        self.assertTrue(json.loads(f)["needControl"])
        e, f = handle(
            e,
            json.dumps(
                {
                    "steps": 40,
                    "commands": {"UAV-01": {"velocity": [3, 0, 0], "message": "test"}},
                }
            ),
        )
        self.assertEqual(e.tick, 20)
        self.assertGreater(e.vel[0, 0], 0)
        self.assertEqual(e.readings[1]["radio"]["peers"][0]["message"], "test")
        first = json.loads(f)["control"]["drones"][0]
        self.assertIn("sensors", first)
        self.assertEqual(len(first["samples"]["imu"]), 20)
        self.assertEqual(len(first["samples"]["flow"]), 5)
        self.assertEqual(first["samples"]["imu"][0]["time"], 0.005)
        self.assertEqual(first["samples"]["imu"][-1]["time"], 0.1)
        self.assertTrue(json.loads(f)["needControl"])

    def test_demo_navigation(self):
        e = Engine(demo())
        reached = set()
        for _ in range(5400):
            self.assertTrue(e.advance(), e.contact)
            reached.add(e.target)
        self.assertEqual(reached, {0, 1, 2, 3})
        self.assertIsNone(e.contact)
        self.assertFalse(e.blocked)

    def test_clock_metadata(self):
        engine = Engine(demo("grid"))
        for count in [0, 1, 20, 0, 40]:
            before = engine.tick
            engine, raw = handle(engine, json.dumps({"steps": count}))
            f = json.loads(raw)
            self.assertEqual(f["tick"], before + count)
            self.assertEqual(f["physicsHz"], 200)
            self.assertAlmostEqual(f["time"], f["tick"] / f["physicsHz"])
            self.assertAlmostEqual(f["controlTicks"] / f["physicsHz"], 0.1)

    def test_map_edges_and_sensors(self):
        scene = Scene(
            drones=[Aircraft(id="A", start=(-180, 167, 3), yaw=0)],
            obstacles=[
                Obstacle(id="distant", kind="column", x=200, y=-200, w=5, d=5, h=8),
                Obstacle(id="nearby", kind="box", x=-165, y=167, w=2, d=4, h=4),
            ],
            waypoints=[(200, 200, 3), (-200, -200, 5)],
        )
        sim = Engine(scene)
        self.assertEqual(sim.readings[0]["tof"]["distance"]["front"], 14)
        self.assertIsNone(sim.contact)
        self.assertEqual(
            sim.world.collision(sim.pos, sim.pos + (20, 0, 0), sim.rot, sim.rot),
            ("A", "nearby"),
        )
        for outside in [-200.01, 200.01]:
            invalid = scene.model_dump()
            invalid["waypoints"] = [(0, outside, 3)]
            with self.assertRaises(ValidationError):
                Scene.model_validate(invalid)

    def test_expanded_presets(self):
        for name in ["canyon", "yard", "grid"]:
            scene = demo(name)
            self.assertIsNone(Engine(scene).contact)
            if name == "grid":
                self.assertEqual(scene.obstacles, [])
            else:
                self.assertTrue(
                    any(abs(o.x) > 100 and abs(o.y) > 100 for o in scene.obstacles)
                )
            self.assertTrue(
                all(
                    abs(o.x) + o.w / 2 <= 200 and abs(o.y) + o.d / 2 <= 200
                    for o in scene.obstacles
                )
            )

    def test_scale_and_clearance(self):
        scene = demo("canyon")
        for obj in scene.obstacles + demo("yard").obstacles:
            if obj.kind == "container":
                self.assertEqual(sorted([obj.w, obj.d]), [2.44, 6.06])
                self.assertEqual(obj.h, 2.59)
                self.assertIn(obj.z, [0, obj.h])
        drone = Aircraft(id="lead", start=(0, 0, 2), yaw=0)
        wall = Obstacle(id="wall", kind="box", x=1, y=0, w=1, d=3, h=4)
        cfg = Scene(drones=[drone], obstacles=[wall], waypoints=[])
        e = Engine(cfg)
        self.assertIsNone(e.contact)
        self.assertAlmostEqual(e.readings[0]["lidar"]["origin"][2], 2.13)
        self.assertAlmostEqual(e.readings[0]["tof"]["distance"]["front"], 0.5)
        wall.x = 0.98
        self.assertEqual(Engine(cfg).contact, ("lead", "wall"))

    def test_schema(self):
        d = demo().model_dump()
        d["drones"][0]["sensors"]["rgb"]["directions"] = [
            "up",
            "down",
            "back",
            "left",
            "right",
        ]
        with self.assertRaises(ValidationError):
            Scene.model_validate(d)


if __name__ == "__main__":
    unittest.main()
