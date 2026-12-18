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


def mission(start, goals, obstacles, algorithm="custom"):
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
        for name in (
            "grid",
            "canyon",
            "yard",
            "slalom",
            "beacon",
            "vertical",
            "challenge",
        ):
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

    def test_only_the_selected_pose_matters_even_in_a_loop(self):
        # A wall is on the incoming leg, the second point is inside it.
        for mode in ("beacon", "custom"):
            s = mission((0, -5, 3), [(0, 5, 3), (0, 0, 3)], [wall(0, 0)], mode)
            s.loop = True
            self.assertTrue(check(s)["valid"], mode)
            self.assertFalse(check(s, 1)["valid"], mode)
            self.assertIn("航点 2", check(s, -1)["reason"])
            # Placing the point across a wall is valid regardless of the
            # intervening geometry and the previous cursor position.
            for snap in (True, False):
                result = check(s, axis=1, origin=-5, snap=snap)
                self.assertTrue(result["valid"])
                self.assertFalse(result["limited"])
                self.assertEqual(result["position"], [0, 5, 3])

    def test_container_near_beacon_does_not_apply_planning_margin(self):
        s = mission(
            (-2.2, -7, 2.5),
            [Waypoint(kind="transit", position=(-2.2, -1.5, 2.5), radius=0.4)],
            [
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
            ],
            "beacon",
        )
        self.assertTrue(check(s)["valid"])
        s.waypoints[0].position = (-2.2, -1.9, 2.5)
        self.assertIn("CARGO", check(s)["reason"])
        s.waypoints[0].position = (-2.2, -3.6, 3.0)
        self.assertTrue(check(s)["valid"])
        s.waypoints[0].position = (-2.2, -3.6, 2.8)
        self.assertFalse(check(s)["valid"])

    def test_follower_clearance_uses_the_formation_only_at_the_target(self):
        s = mission((0, -5, 3), [(0, 5, 3)], [wall(4, 0, rotation=(15, 20, 30))])
        s.drones.append(Aircraft(id="B", start=(4, -5, 3)))
        self.assertTrue(check(s)["valid"])
        s.obstacles[0].y = 5
        preview = check(s)
        self.assertFalse(preview["valid"])
        self.assertIn("B ", preview["reason"])
        self.assertEqual(preview["centers"][1], [4, 5, 3])
        s.drones[1].start = (0.9, -5, 3)
        self.assertIn("重叠", check(s)["reason"])

    def test_custom_landing_checks_every_drone_at_ground_level(self):
        scene = mission(
            (0, -6, 2.5),
            [Waypoint(kind="land", position=(0, 0, 0), radius=0.3)],
            [wall(4, 0)],
        )
        scene.drones.append(Aircraft(id="B", start=(4, -6, 4.5)))
        self.assertFalse(check(scene)["valid"])
        scene.waypoints[0].radius = 3
        preview = check(scene)
        self.assertTrue(preview["valid"])
        a, b = preview["centers"]
        self.assertAlmostEqual(b[0] - a[0], 4)
        self.assertAlmostEqual(b[1], a[1])
        scene.drones[1].start = (0, -6, 4.5)
        self.assertIn("重叠", check(scene)["reason"])

    def test_landing_tests_the_rest_pose_inside_the_pad_not_the_descent(self):
        s = mission(
            (0, -5, 2.5),
            [
                Waypoint(kind="land", position=(0, 0, 0), radius=0.4),
                Waypoint(kind="transit", position=(0, 6, 3), radius=0.4),
            ],
            [Obstacle(kind="box", id="ROOF", x=0, y=0, z=0.9, w=0.6, d=0.6, h=0.3)],
            "beacon",
        )
        preview = check(s)
        self.assertTrue(preview["valid"])
        self.assertEqual(preview["centers"], [[0, 0, REST_HEIGHT]])
        with self.assertRaises(ValidationError):
            check(s, axis=2, origin=1)
        s.obstacles[0].z = 0
        self.assertFalse(check(s)["valid"])
        s.waypoints[0].radius = 3
        preview = check(s)
        self.assertTrue(preview["valid"])
        x, y, z = preview["centers"][0]
        self.assertAlmostEqual(z, REST_HEIGHT)
        self.assertTrue(0.3 < math.hypot(x, y) <= 3)
        self.assertEqual(preview["position"], [0, 0, 0])
        s.obstacles.append(wall(0, 6))
        self.assertTrue(check(s)["valid"])
        self.assertFalse(check(s, 1)["valid"])
