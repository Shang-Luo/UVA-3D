import unittest

import numpy as np
from pydantic import ValidationError

from backend.engine import Command, Engine
from backend.model import HZ, Aircraft, FlightCeiling, Scene, Waypoint, demo
from backend.route_check import RouteRequest, check_route


def scene(*, algorithm="custom", height=2, start=1.25, points=()):
    return Scene(
        drones=[Aircraft(id="A", start=(0, 0, start))],
        waypoints=points,
        obstacles=[],
        loop=False,
        algorithm=algorithm,
        ceiling=FlightCeiling(enabled=True, height=height),
    )


class CeilingTests(unittest.TestCase):
    def test_vertical_course_replans_around_tall_wall_with_ceiling(self):
        cfg = demo("vertical")
        cfg.ceiling = FlightCeiling(enabled=True, height=2.5)
        e = Engine(cfg)
        excursion = 0
        for _ in range(HZ * 20):
            if not e.advance():
                break
            excursion = max(excursion, abs(e.pos[0, 0]))
            self.assertLessEqual(e.pos[0, 2], 2.5)
            self.assertTrue(all(p[2] <= 2.5 for p in e.plan))
        self.assertGreater(excursion, 4)
        self.assertTrue(e.finished)
        self.assertIsNone(e.contact)

    def test_old_scenes_and_limits(self):
        old = scene().model_dump(exclude={"ceiling"})
        cfg = Scene.model_validate(old)
        self.assertFalse(cfg.ceiling.enabled)
        self.assertEqual(cfg.ceiling.height, 6)
        for h in (0, 0.399, 60.01, float("nan")):
            with self.assertRaises(ValidationError):
                FlightCeiling(height=h)
        cfg.ceiling.height = 0.4
        engine = Engine(cfg)
        self.assertFalse(engine.blocked)
        engine.control({"A": Command(velocity=(0, 0, 1))})
        self.assertTrue(engine.advance())
        self.assertGreater(engine.pos[0, 2], 1.25)

    def test_conflicts_block_flight_but_keep_scene_editable(self):
        for algorithm in ("custom", "beacon"):
            for cfg, label in [
                (scene(algorithm=algorithm, start=2.01), "A"),
                (
                    scene(algorithm=algorithm, points=[(2, 0, 2), (3, 0, 2.01)]),
                    "航点 2",
                ),
            ]:
                e = Engine(cfg)
                self.assertTrue(e.blocked)
                self.assertIn(label, e.snapshot()["blockedReason"])
                self.assertNotIn("blockedReason", e.controller_frame())
                self.assertFalse(e.advance())
                np.testing.assert_array_equal(e.pos, e.starts)
                self.assertFalse(e.need_control)

    def test_waypoint_free_motion_clips_and_grid_motion_rejects(self):
        cfg = scene(points=[(2, 0, 4)])
        check = dict(scene=cfg, index=0, axis=2, origin=1.5)
        self.assertFalse(check_route(RouteRequest(scene=cfg))["valid"])
        for snap, goal in [(False, 2), (True, 1.5)]:
            answer = check_route(RouteRequest(**check, snap=snap))
            self.assertTrue(answer["valid"] and answer["limited"])
            self.assertEqual(answer["position"][2], goal)
            self.assertIn("禁飞高度", answer["reason"])

    def test_all_aircraft_stop_climbing_and_can_leave_limit(self):
        cfg = scene(height=2.17)
        cfg.drones.append(Aircraft(id="B", start=(5, 0, 2.17)))
        e = Engine(cfg)
        for tick in range(HZ * 4):
            if e.need_control:
                for data in e.controller_frame()["control"]["drones"]:
                    self.assertEqual(set(data), {"id", "sensors", "samples", "beacon"})
                e.control({k: Command(velocity=(0, 1, 11)) for k in ("A", "B")})
            self.assertTrue(e.advance())
            self.assertTrue((e.pos[:, 2] <= cfg.ceiling.height).all())
        self.assertTrue((e.pos[:, 1] > 2).all())
        np.testing.assert_allclose(e.pos[:, 2], 2.17, atol=0.01)
        e.control({k: Command(velocity=(0, 0, -1)) for k in ("A", "B")})
        self.assertTrue(e.advance())
        self.assertTrue((e.vel[:, 2] < 0).all())

    def test_braking_reserves_acceleration_during_hard_lateral_turns(self):
        e = Engine(scene(height=20))
        for tick in range(HZ * 7):
            if e.need_control:
                command = (
                    (0, 0, 12)
                    if e.pos[0, 2] < 11
                    else ((-1) ** (tick // 20) * 11, 0, 3)
                )
                e.control({"A": Command(velocity=command)})
            self.assertTrue(e.advance())
            self.assertLessEqual(np.linalg.norm(e.acc[0]), 5.5 + 1e-8)
            self.assertLessEqual(e.pos[0, 2], 20)
        self.assertAlmostEqual(e.pos[0, 2], 20, places=2)
        self.assertAlmostEqual(e.vel[0, 2], 0, places=2)

    def test_landing_and_relaunch_below_low_ceiling_for_both_controllers(self):
        pads = [Waypoint(kind="land", position=(x, 0, 0), radius=0.45) for x in (0, 2)]
        for algorithm in ("beacon", "custom"):
            cfg = scene(algorithm=algorithm, height=1.42, points=pads)
            e = Engine(cfg)
            phases = set()
            for _ in range(HZ * 18):
                if e.finished or e.blocked or e.contact:
                    break
                phases.add((e.nav or e.missions[0]).phase)
                if e.need_control:
                    e.control({"A": Command(velocity=(1, 0, 0))})
                e.advance()
                self.assertLessEqual(e.pos[0, 2], cfg.ceiling.height)
                for p in e.plan:
                    self.assertLessEqual(p[2], cfg.ceiling.height + 1e-9)
            self.assertIn("takeoff", phases)
            self.assertTrue(e.finished, (algorithm, e.pos, phases, e.contact))
