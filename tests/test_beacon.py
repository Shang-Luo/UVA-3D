"""End-to-end single aircraft missions and on-board input boundary checks."""

import json
import unittest
from unittest.mock import patch

import numpy as np
from pydantic import ValidationError

from backend.beacon import Navigator, Signal
from backend.engine import Engine
from backend.geometry import REST_HEIGHT
from backend.main import handle
from backend.model import HZ, Obstacle, Scene, Waypoint, demo


class BeaconTest(unittest.TestCase):
    def run_until_end(self, engine, seconds=50):
        for _ in range(seconds * HZ):
            if not engine.advance():
                break
        self.assertIsNone(engine.contact)
        self.assertFalse(engine.blocked)
        self.assertTrue(engine.finished)

    def test_staggered_walls_landing_takeoff_final_stop(self):
        scene = demo("beacon")
        with patch(
            "backend.engine.plan_leg", side_effect=AssertionError("surveyed map used")
        ):
            e = Engine(scene)
            phases = []
            trace = []
            landed = []
            last_target = 0
            for _ in range(45 * HZ):
                if not e.advance():
                    break
                if not phases or e.nav.phase != phases[-1]:
                    phases.append(e.nav.phase)
                    if e.nav.phase == "landed":
                        landed.append((e.tick, e.target))
                if e.nav.phase == "landed":
                    self.assertAlmostEqual(e.pos[0, 2], REST_HEIGHT)
                    np.testing.assert_allclose(e.vel, 0)
                    self.assertLess(
                        np.linalg.norm(e.broadcast(e.pos[0]).relative[:2]),
                        scene.waypoints[e.target].radius,
                    )
                if last_target != e.target:
                    if last_target == 0:
                        self.assertLessEqual(
                            np.linalg.norm(e.pos[0] - scene.waypoints[0].position),
                            scene.waypoints[0].radius,
                        )
                    else:
                        self.assertGreaterEqual(e.tick - landed[0][0], HZ)
                    last_target = e.target
                if e.nav.phase == "takeoff":
                    self.assertLess(np.linalg.norm(e.pos[0, :2] - [-3, 6]), 0.05)
                if e.tick % 20 == 0:
                    np.testing.assert_allclose(
                        e.nav.here, e.pos[0] - e.starts[0], atol=1e-8
                    )
                    trace.append(e.pos[0].copy())
            self.assertIsNone(e.contact)
            self.assertTrue(e.finished)
            self.assertEqual([t for _, t in landed], [1, 2])
            self.assertEqual(
                phases,
                [
                    "navigate",
                    "descending",
                    "landed",
                    "takeoff",
                    "navigate",
                    "descending",
                    "landed",
                ],
            )
            self.assertGreater(len(e.nav.points), 10000)
            self.assertGreater(min(trace, key=lambda p: abs(p[1] + 4.5))[0], 1.6)
            self.assertLess(min(trace, key=lambda p: abs(p[1] - 1))[0], -1.6)
            self.assertFalse(e.advance())

    def test_mirrored_openings_change_steering(self):
        scene = demo("beacon")
        scene.waypoints = scene.waypoints[:1]
        original = Engine(scene)
        for obj in scene.obstacles[:2]:
            obj.x = -obj.x
        mirrored = Engine(scene)
        self.assertGreater(original.guidance()[0, 0], 0)
        self.assertLess(mirrored.guidance()[0, 0], 0)
        self.run_until_end(mirrored)
        self.assertEqual(mirrored.nav.phase, "complete")

    def test_no_hidden_map_or_future_waypoints(self):
        # With the exact same returns, changing scene truth must not change control.
        def no_returns(e):
            e.readings[0]["lidar"] = {"time": e.tick / HZ, "points": []}

        with patch("backend.engine.sample", no_returns):
            scene = demo("beacon")
            blocked = Engine(scene)
            scene = demo("beacon")
            scene.obstacles = []
            scene.waypoints = scene.waypoints[:1]
            empty = Engine(scene)
            for _ in range(80):
                blocked.advance()
                empty.advance()
            np.testing.assert_array_equal(blocked.pos, empty.pos)
            self.assertEqual(blocked.pos[0, 0], 0)
            self.assertEqual(blocked.nav.points, {})

    def test_wire_deltas_and_reanchor(self):
        e, reply = handle(None, json.dumps({"scene": demo("beacon").model_dump()}))
        b = json.loads(reply)["beacon"]
        self.assertEqual(b["relative"], [0, 13, 0])
        self.assertEqual(b["count"], len(b["points"]))
        self.assertGreater(b["count"], 100)
        self.assertEqual(e.snapshot()["beacon"]["points"], [])
        _, reply = handle(e, '{"steps":40}')
        update = json.loads(reply)["beacon"]
        self.assertEqual(update["count"], b["count"] + len(update["points"]))
        self.assertGreater(len(update["points"]), 0)
        # Observe the same object across a beacon handover.
        nav = Navigator(2, REST_HEIGHT)
        nav.fix(Signal((5, 0, 0), "transit", 0.4), 0)
        nav.scan(np.array([[2, 1, 0.1]]))
        nav.fix(Signal((4, 0, 0), "transit", 0.4), 0.1)
        nav.lock(Signal((0, 4, 0), "land", 1))
        nav.fix(Signal((0, 3, 0), "land", 1), 0.2)
        nav.scan(np.array([[1, 0, 0.1]]))
        self.assertEqual(len(nav.points), 1)

    def test_blocked_pad_and_ordinary_ground_collision(self):
        scene = demo("beacon")
        scene.waypoints = [Waypoint(kind="land", position=(0, -4.9, 0), radius=0.25)]
        e = Engine(scene)
        self.assertTrue(e.blocked)
        self.assertFalse(e.finished)
        self.assertFalse(e.advance())
        scene.algorithm = "custom"
        scene.waypoints = []
        scene.drones[0].start = (0, -9, 0.45)
        e = Engine(scene)
        e.vel[0, 2] = -2
        for _ in range(80):
            e.commands = np.array([[0, 0, -2]])
            if not e.advance():
                break
        self.assertEqual(e.contact, ("UAV-01", "地面"))

    def test_low_box_directly_below_and_off_centre_landing(self):
        scene = demo("beacon")
        scene.waypoints = [Waypoint(kind="land", position=(0, -9, 0), radius=0.1)]
        scene.obstacles = [Obstacle(id="box", kind="box", w=1, d=1, h=0.4, x=0, y=-9)]
        e = Engine(scene)
        self.assertTrue(e.blocked)
        self.assertIsNone(e.contact)
        self.assertFalse(e.finished)
        scene.waypoints = [Waypoint(kind="land", position=(0, -5, 0), radius=2)]
        scene.obstacles = [
            Obstacle(id="post", kind="column", w=0.6, d=0.6, h=3, x=0, y=-5)
        ]
        e = Engine(scene)
        self.run_until_end(e)
        offset = np.linalg.norm(e.pos[0, :2] - [0, -5])
        self.assertLessEqual(offset, 2)
        self.assertGreater(offset, 0.9)
        self.assertAlmostEqual(e.pos[0, 2], REST_HEIGHT)

    def test_new_return_interrupts_descent_and_ascent(self):
        signal = Signal((0, 0, -2.5), "land", 1)
        nav = Navigator(2, REST_HEIGHT)
        nav.fix(signal, 0)
        nav.fly(signal, 0)
        self.assertEqual(nav.phase, "descending")
        nav.scan(np.array([[0.1, 0, -1]]))
        self.assertFalse(nav.fly(signal, 0.1))
        self.assertEqual(nav.phase, "blocked")
        nav = Navigator(2, REST_HEIGHT)
        nav.fix(Signal((0, 0, -REST_HEIGHT), "land", 1), 0)
        nav.touchdown(0)
        signal = Signal((2, 3, 2.4), "transit", 0.25)
        nav.lock(signal)
        nav.scan(np.array([[0.1, 0, 1]]))
        self.assertFalse(nav.fly(signal, 1.1))
        self.assertEqual(nav.phase, "blocked")

    def test_scene_validation_and_legacy_waypoints(self):
        scene = demo("beacon").model_dump()
        self.assertEqual(Scene.model_validate(scene), demo("beacon"))
        for bad in ({"radius": 0}, {"position": [0, 1, 0]}, {"kind": "land"}):
            other = demo("beacon").model_dump()
            other["waypoints"][0].update(bad)
            with self.assertRaises(ValidationError):
                Scene.model_validate(other)
        with self.assertRaises(ValidationError):
            Scene.model_validate({**scene, "drones": demo("grid").drones})
        scene["waypoints"] = [[0, -9.25, 2.5]]
        e = Engine(Scene.model_validate(scene))
        self.assertTrue(e.finished)
        for key, value in (("enabled", False), ("hz", 1)):
            other = demo("beacon").model_dump()
            other["drones"][0]["sensors"]["lidar"][key] = value
            with self.assertRaises(ValidationError):
                Scene.model_validate(other)

    def test_vertical_passage_replans_without_world_access(self):
        with patch(
            "backend.engine.plan_leg", side_effect=AssertionError("map supplied")
        ):
            scene = demo("vertical")
            self.assertEqual(len(scene.waypoints), 1)
            self.assertEqual(scene.drones[0].start[2], scene.waypoints[0].position[2])
            e = Engine(scene)
            self.assertGreater(max(z for _, _, z in e.snapshot()["plan"]), 3)
            crossed = []
            plans = []
            for _ in range(16 * HZ):
                if not e.advance():
                    break
                if e.tick % 20 == 0:
                    crossed.append(e.pos[0].copy())
                    plans.extend(e.plan)
            self.assertIsNone(e.contact)
            self.assertFalse(e.blocked)
            self.assertTrue(e.finished)
            self.assertGreater(min(crossed, key=lambda p: abs(p[1] + 2.5))[2], 3.32)
            self.assertLess(min(crossed, key=lambda p: abs(p[1] - 2.5))[2], 1.68)
            self.assertLess(min(z for _, _, z in plans), 1.68)
            self.assertLess(max(abs(p[0]) for p in crossed), 1.0)
            self.assertLessEqual(np.linalg.norm(e.broadcast(e.pos[0]).relative), 0.4)

    def test_beacon_near_container_uses_reachable_part_of_sphere(self):
        s = demo("beacon")
        s.drones[0].start = (-2.2, -7, 2.5)
        w = Waypoint(kind="transit", position=(-2.2, -1.5, 2.5), radius=0.4)
        s.waypoints = [w]
        s.obstacles = [
            Obstacle(
                id="CARGO",
                kind="container",
                x=-2.2,
                y=-3.6,
                z=0,
                w=6.06,
                d=2.44,
                h=2.59,
            )
        ]
        e = Engine(s)
        self.run_until_end(e, 15)
        self.assertLessEqual(np.linalg.norm(e.pos[0] - w.position), w.radius)
        np.testing.assert_allclose(e.nav.goal + e.starts[0], w.position)
