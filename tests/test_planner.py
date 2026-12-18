"""Regression flights for the factory courses, using real sensor observations."""

import unittest
from typing import get_args

import numpy as np
from pydantic import ValidationError

from backend.engine import Engine
from backend.geometry import REST_HEIGHT
from backend.model import HZ, Scene, Terrain, demo


class CourseTest(unittest.TestCase):
    def test_only_beacon_and_custom_controllers(self):
        for terrain in get_args(Terrain):
            cfg = demo(terrain)
            self.assertEqual(cfg.algorithm, "beacon")
            self.assertEqual(len(cfg.drones), 1)
            self.assertTrue(cfg.drones[0].sensors["lidar"].enabled)
            self.assertEqual(Scene.model_validate(cfg.model_dump()), cfg)
            custom = Scene.model_validate({**cfg.model_dump(), "algorithm": "custom"})
            self.assertEqual(custom.waypoints, cfg.waypoints)
            engine = Engine(custom)
            self.assertIsNone(engine.nav)
            self.assertTrue(engine.snapshot()["needControl"])
        for mode in ["formation", "avoid", "hover"]:
            with self.assertRaises(ValidationError):
                Scene.model_validate({**demo().model_dump(), "algorithm": mode})

    def test_slalom(self):
        cfg = demo("slalom")
        self.assertEqual(len(cfg.waypoints), 1)
        engine = Engine(cfg)
        self.assertGreater(len(engine.plan), 2)
        for _ in range(25 * HZ):
            if not engine.advance():
                break
        self.assertTrue(engine.finished)
        self.assertIsNone(engine.contact)
        self.assertLessEqual(np.linalg.norm(engine.pos[0] - cfg.waypoints[0]), 0.4)

    def test_challenge_with_climbs_underpasses_and_relaunch(self):
        cfg = demo("challenge")
        # No lateral or vertical detour hints in the waypoints.
        self.assertEqual([p.position[0] for p in cfg.waypoints], [0] * 6)
        self.assertEqual(
            {p.position[2] for p in cfg.waypoints if p.kind == "transit"}, {2.5}
        )
        e = Engine(cfg)
        trace = [e.pos[0].copy()]
        phases = set()
        for _ in range(115 * HZ):
            if not e.advance():
                break
            if e.tick % 10 == 0:
                trace.append(e.pos[0].copy())
                phases.add((e.target, e.nav.phase))
        self.assertIsNone(e.contact)
        self.assertFalse(e.blocked)
        self.assertTrue(e.finished)
        self.assertEqual({k for k, phase in phases if phase == "landed"}, {2, 5})
        self.assertIn((3, "takeoff"), phases)
        self.assertAlmostEqual(e.pos[0, 2], REST_HEIGHT)
        self.assertLess(np.linalg.norm(e.pos[0, :2] - [0, 48]), 1.2)
        self.assertGreater(np.linalg.norm(np.diff(trace, axis=0), axis=1).sum(), 100)

        def at(y):
            return min(trace, key=lambda p: abs(p[1] - y))

        self.assertGreater(at(-27)[2], 3.2)
        self.assertLess(at(-21)[2], 2.0)
        self.assertLess(at(5)[0], -1.5)
        self.assertGreater(at(11)[0], 1.5)
        self.assertLess(at(21)[2], 2.2)
        self.assertGreater(at(27)[2], 3.4)
