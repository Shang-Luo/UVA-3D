"""Automatic waypoint transitions must not rely on script cooperation."""

import json
import runpy
import unittest
from pathlib import Path

import numpy as np

from backend.engine import Command, Engine
from backend.geometry import REST_HEIGHT
from backend.main import handle
from backend.model import HZ, Aircraft, Obstacle, Scene, Waypoint

SCRIPT = Path(__file__).resolve().parents[1] / "examples" / "waypoint.py"


def pad(x, y, radius=0.65):
    return Waypoint(kind="land", position=(x, y, 0), radius=radius)


def mission(points, *, start=(0, -6, 2.5), loop=False, obstacles=()):
    return Scene(
        algorithm="custom",
        drones=[Aircraft(id="A", start=start)],
        waypoints=points,
        obstacles=obstacles,
        loop=loop,
    )


class CustomMissionTests(unittest.TestCase):
    def test_real_example_two_landings_and_relaunch(self):
        cfg = mission([(0, -4, 2.5), pad(0, -2), (0, 2, 2.5), pad(0, 5)])
        step = runpy.run_path(str(SCRIPT))["step"]
        e, raw = handle(None, json.dumps({"scene": cfg.model_dump()}))
        transitions = []
        for _ in range(350):
            state = json.loads(raw)
            m = e.missions[0]
            if not transitions or transitions[-1][:2] != (m.target, m.phase):
                transitions.append((m.target, m.phase, e.tick))
            if state["finished"] or state["blocked"] or state["contact"]:
                break
            req = {"steps": 20}
            if state["needControl"]:
                self.assertEqual(m.phase, "navigate")
                d = state["control"]["drones"][0]
                self.assertEqual(len(d["samples"]["imu"]), 20 if e.tick else 1)
                req["commands"] = step(state["control"])
            else:
                self.assertNotIn("control", state)
                if m.phase == "landed":
                    np.testing.assert_allclose(e.vel[0], 0)
                    self.assertAlmostEqual(e.pos[0, 2], REST_HEIGHT)
                    self.assertLessEqual(
                        np.linalg.norm(m.signal(e.pos[0]).relative[:2]), 0.65
                    )
            e, raw = handle(e, json.dumps(req))
        self.assertTrue(e.finished)
        self.assertFalse(e.need_control)
        self.assertIsNone(e.contact)
        self.assertFalse(e.blocked)
        self.assertEqual([i for i, p, _ in transitions if p == "landed"], [1, 3])
        ticks = {(i, p): t for i, p, t in transitions}
        self.assertGreaterEqual(ticks[(2, "takeoff")] - ticks[(1, "landed")], HZ)
        self.assertGreater(ticks[(2, "navigate")], ticks[(2, "takeoff")])
        self.assertGreaterEqual(e.tick - ticks[(3, "landed")], HZ)
        self.assertFalse(e.advance())

    def test_loop_relaunches_to_first_and_single_pad_stays_landed(self):
        for points in [[pad(0, -6)], [(0, -6, 2.5), pad(0, -6)]]:
            e = Engine(mission(points, loop=True))
            for _ in range(12 * HZ):
                if e.need_control and e.tick > 0:
                    break
                if e.need_control:
                    e.control({})
                if not e.advance():
                    break
            self.assertIsNone(e.contact)
            if len(points) == 1:
                self.assertTrue(e.finished)
                self.assertEqual(e.missions[0].phase, "landed")
            else:
                self.assertFalse(e.finished)
                self.assertEqual(e.target, 0)
                self.assertEqual(e.missions[0].phase, "navigate")
                self.assertGreater(e.pos[0, 2], 2.4)

    def test_high_speed_crossing_clears_the_old_velocity_command(self):
        cfg = mission(
            [Waypoint(kind="transit", position=(0, -5.5, 2.5), radius=0.1), (0, 8, 3)]
        )
        e = Engine(cfg)
        e.vel[0, 1] = 11
        e.control({"A": Command(velocity=(0, 11, 0))})
        for _ in range(20):
            e.advance()
        self.assertEqual(e.target, 1)
        self.assertTrue(e.need_control)
        self.assertLess(e.vel[0, 1], 11)
        self.assertAlmostEqual(
            e.control_state()["drones"][0]["beacon"]["relative"][2], 0.5
        )

    def test_other_aircraft_still_gets_control_and_cannot_cancel_landing(self):
        cfg = mission([pad(0, -6)])
        cfg.drones.append(Aircraft(id="B", start=(6, -6, 3)))
        e = Engine(cfg)
        for _ in range(6 * HZ):
            if e.need_control:
                a, b = e.control_state()["drones"]
                self.assertIsNone(a["beacon"])
                self.assertIsNotNone(b["beacon"])
                e.control(
                    {"A": Command(velocity=(9, 0, 0)), "B": Command(velocity=(0, 0, 0))}
                )
            self.assertTrue(e.advance())
        self.assertTrue(e.missions[0].done)
        self.assertFalse(e.finished)
        np.testing.assert_allclose(e.pos[0], [0, -6, REST_HEIGHT])
        np.testing.assert_allclose(e.pos[1], [6, -6, 3])

    def test_no_route_remains_flyable(self):
        e = Engine(mission([]))
        self.assertTrue(e.need_control)
        self.assertIsNone(e.control_state()["drones"][0]["beacon"])
        e.control({"A": Command(velocity=(1, 0, 0))})
        for _ in range(20):
            self.assertTrue(e.advance())
        self.assertGreater(e.pos[0, 0], 0)
        self.assertFalse(e.finished)

    def test_obstructed_descent_or_takeoff_stops_without_teleporting(self):
        for z, h, start in [(0, 0.8, 2.5), (1.7, 1, 1.1)]:
            obstacle = Obstacle(id="roof", kind="box", x=0, y=-6, z=z, w=3, d=3, h=h)
            e = Engine(
                mission(
                    [pad(0, -6), (0, 5, 4)], start=(0, -6, start), obstacles=[obstacle]
                )
            )
            for _ in range(10 * HZ):
                if not e.advance():
                    break
            self.assertTrue(e.blocked)
            self.assertFalse(e.finished)
            self.assertIsNone(e.contact)
            self.assertFalse(e.need_control)
            self.assertAlmostEqual(e.pos[0, 2], start if not z else REST_HEIGHT)
