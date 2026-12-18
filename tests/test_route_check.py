import math
import unittest

from pydantic import ValidationError

from backend.geometry import REACH, REST_HEIGHT
from backend.model import Aircraft, Obstacle, Scene, Waypoint, demo
from backend.route_check import RouteRequest, check_route


def check(scene, index=0, **move):
    return check_route(RouteRequest(scene=scene, index=index, **move))


def wall(x, y, **kwargs):
    return Obstacle(id="WALL", kind="box", x=x, y=y, w=4, d=2, h=5, **kwargs)


def mission(start, goals, obstacles, algorithm="formation"):
    return Scene(
        terrain="grid",
        drones=[Aircraft(id="A", start=start)],
        waypoints=goals,
        obstacles=obstacles,
        algorithm=algorithm,
        loop=False,
    )


class RouteTests(unittest.TestCase):
    def test_templates_and_no_points(self):
        for name in ("grid", "canyon", "yard", "slalom", "beacon"):
            s = demo(name)
            preview = check(s)
            self.assertTrue(preview["valid"], (name, preview))
            self.assertEqual(len(preview["centers"]), len(s.drones))
            self.assertAlmostEqual(preview["radius"], REACH)
        empty = mission((0, 0, 3), [], [])
        self.assertTrue(check(empty, -1)["valid"])
        with self.assertRaises(ValidationError):
            check(empty)

    def test_snap_holds_free_motion_reaches_clearance_boundary(self):
        s = mission((2, -4, 3), [(-1, 1, 3)], [wall(-2.612, 1)])
        self.assertFalse(check(s)["valid"])
        for snap, x in ((True, 2), (False, 0)):
            preview = check(s, axis=0, origin=2, snap=snap)
            self.assertTrue(preview["limited"])
            self.assertTrue(preview["valid"])
            self.assertEqual(preview["position"], [x, 1, 3])
            self.assertEqual(preview["centers"], [[x, 1, 3]])
            self.assertIn("WALL", preview["reason"])
        self.assertEqual(s.waypoints, [(-1, 1, 3)])
        s.obstacles.clear()
        self.assertEqual(check(s, axis=0, origin=2)["position"], [-1, 1, 3])

    def test_follower_only_collision_in_the_middle_of_a_leg(self):
        s = mission((0, -5, 3), [(0, 5, 3)], [wall(4, 0, rotation=(15, 20, 30))])
        self.assertTrue(check(s)["valid"])
        s.drones.append(Aircraft(id="B", start=(4, -5, 3)))
        preview = check(s)
        self.assertFalse(preview["valid"])
        self.assertIn("B ", preview["reason"])
        self.assertEqual(preview["centers"][1], [4, 5, 3])
        s.drones[1].start = (0.9, -5, 3)
        self.assertIn("重叠", check(s)["reason"])

    def test_checks_distant_legs_and_loop_back(self):
        s = mission((-5, -6, 3), [(-5, -5, 3), (5, -5, 3), (5, 5, 3)], [wall(0, 0)])
        self.assertTrue(check(s)["valid"])
        s.loop = True
        self.assertFalse(check(s)["valid"])
        s.loop = False
        s.obstacles = [wall(5, 0)]
        self.assertIn("航点 3", check(s)["reason"])

    def test_obstacle_avoidance_is_checked_using_detours(self):
        s = demo("slalom")
        self.assertTrue(check(s)["valid"])
        s.algorithm = "formation"
        self.assertFalse(check(s)["valid"])
        s.algorithm = "avoid"
        s.obstacles.append(wall(0, 10))
        self.assertFalse(check(s)["valid"])

    def test_landing_preview_checks_vertical_path_and_an_alternative_touchdown(self):
        s = mission(
            (0, -5, 2.5),
            [
                Waypoint(kind="land", position=(0, 0, 0), radius=0.4),
                Waypoint(kind="transit", position=(0, 6, 3), radius=0.4),
            ],
            [Obstacle(kind="box", id="ROOF", x=0, y=0, z=0.9, w=0.6, d=0.6, h=0.3)],
            "beacon",
        )
        self.assertFalse(check(s)["valid"])
        with self.assertRaises(ValidationError):
            check(s, axis=2, origin=1)
        s.waypoints[0].radius = 3
        preview = check(s)
        self.assertTrue(preview["valid"])
        self.assertEqual(preview["approach"], 2.5)
        x, y, z = preview["centers"][0]
        self.assertAlmostEqual(z, REST_HEIGHT)
        self.assertTrue(0.3 < math.hypot(x, y) < 3)
        self.assertEqual(preview["position"], [0, 0, 0])
        s.obstacles.append(wall(0, 6))
        self.assertFalse(check(s)["valid"])
