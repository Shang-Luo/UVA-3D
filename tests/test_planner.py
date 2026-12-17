import json
import unittest

import numpy as np

from backend.engine import Engine
from backend.main import handle
from backend.model import HZ, demo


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
