import json
import unittest

import numpy as np

from backend.engine import Engine
from backend.main import handle
from backend.model import HZ, Aircraft, Obstacle, Scene, demo


class PlannerTest(unittest.TestCase):
    def test_slalom_control_and_detour(self):
        s = demo("slalom")
        self.assertEqual(len(s.waypoints), 1)
        straight = Engine(s.model_copy(update={"algorithm": "formation"}))
        for _ in range(4 * HZ):
            if not straight.advance():
                break
        self.assertEqual(straight.contact, ("UAV-01", "OBS-01"))

        e = Engine(s)
        self.assertGreater(len(e.plan), 2)
        self.assertGreater(max(p[2] for p in e.plan), 4.0)
        self.assertEqual(e.snapshot()["plan"][-1], list(s.waypoints[0]))
        for _ in range(20 * HZ):
            if not e.advance():
                break
        self.assertIsNone(e.contact)
        self.assertTrue(e.finished)
        self.assertLess(np.linalg.norm(e.pos[0] - s.waypoints[0]), 0.12)
        np.testing.assert_allclose(e.pos - e.pos[0], e.starts - e.starts[0], atol=1e-6)

    def test_edit_replans_and_respects_followers(self):
        s = demo("slalom")
        # Force a horizontal detour to test mirror symmetry separately from
        # the shorter overflight in the unmodified slalom scene.
        for o in s.obstacles:
            o.h = 60
        before = Engine(s).plan
        for o in s.obstacles:
            o.x *= -1
        after = Engine(s).plan
        self.assertGreater(before[1][0], 0)
        self.assertLess(after[1][0], 0)
        # Leave a straight path for the leader, but obstruct one wingman.
        s.obstacles = s.obstacles[:1]
        s.obstacles[0].x = 2.25
        s.obstacles[0].w = 1.0
        self.assertGreater(len(Engine(s).plan), 2)
        s.drones = s.drones[:1]
        self.assertEqual(len(Engine(s).plan), 2)
        s.obstacles[0].x = 0
        s.obstacles[0].h = 0.5
        self.assertEqual(len(Engine(s).plan), 2)

    def test_unreachable_goal_holds_position(self):
        s = demo("slalom")
        s.waypoints = [(0, -3, 2.5)]
        e, raw = handle(None, json.dumps({"scene": s.model_dump(), "steps": 40}))
        result = json.loads(raw)
        self.assertTrue(result["blocked"])
        self.assertEqual(result["tick"], 0)
        self.assertFalse(result["finished"])
        self.assertEqual(result["plan"], [])
        np.testing.assert_array_equal(e.pos, e.starts)

    def test_default_planner_climbs_and_descends_between_equal_altitudes(self):
        scene = demo("vertical")
        s = Scene(
            drones=scene.drones,
            obstacles=scene.obstacles,
            waypoints=[(0, 6, 2.5)],
            loop=False,
        )
        self.assertEqual(s.algorithm, "avoid")
        e = Engine(s)
        self.assertTrue(any(z > 3 for _, _, z in e.plan))
        self.assertTrue(any(z < 2 for _, _, z in e.plan))
        for _ in range(16 * HZ):
            if not e.advance():
                break
        self.assertTrue(e.finished)
        self.assertIsNone(e.contact)

    def test_slope_and_vertical_segment_intersections(self):
        s = Scene(
            drones=[Aircraft(id="A", start=(0, -6, 1))],
            obstacles=[Obstacle(id="wall", kind="box", x=0, y=4, z=0, w=12, d=1, h=3)],
            waypoints=[(0, 6, 7)],
            loop=False,
        )
        # The climb is already high enough at the wall.
        self.assertEqual(len(Engine(s).plan), 2)
        s.obstacles[0].y = -6
        s.obstacles[0].z = 3
        s.obstacles[0].h = 1
        s.waypoints = [(0, -6, 7)]
        e = Engine(s)
        self.assertGreater(len(e.plan), 2)
        for _ in range(15 * HZ):
            if not e.advance():
                break
        self.assertIsNone(e.contact)
        self.assertTrue(e.finished)
