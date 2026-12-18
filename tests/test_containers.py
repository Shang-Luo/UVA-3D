import unittest

import numpy as np
from pydantic import ValidationError

from backend.geometry import World, rotation
from backend.model import Aircraft, Obstacle, Scene
from backend.planner import plan_leg


def fixture(angles):
    return Scene(
        drones=[Aircraft(id="A", start=(0, -8, 3))],
        waypoints=[],
        obstacles=[
            Obstacle(
                id="cargo",
                kind="container",
                x=0,
                y=0,
                z=2,
                w=6,
                d=2,
                h=2,
                rotation=angles,
            )
        ],
    )


def cast(world, origin, direction):
    distance, face = world.cast(
        np.array([origin], float),
        np.array([direction], float),
        np.array([0]),
        np.array([[0, -8, 3.0]]),
        60.0,
    )
    return distance[0], face[0]


def contact(world, p, q=None):
    r = rotation(np.zeros((1, 3)))
    return world.collision(
        np.array([p], float), np.array([q if q is not None else p], float), r, r
    )


class ContainerTests(unittest.TestCase):
    def test_yaw_changes_rays_sweep_and_planner(self):
        flat = World(fixture((0, 0, 0)))
        yaw = World(fixture((0, 0, 90)))
        self.assertAlmostEqual(cast(flat, (-5, 0, 3), (1, 0, 0))[0], 2)
        self.assertAlmostEqual(cast(yaw, (-5, 0, 3), (1, 0, 0))[0], 4)
        self.assertIsNone(contact(flat, (0, 2.6, 3)))
        self.assertEqual(contact(yaw, (0, 2.6, 3)), ("A", "cargo"))
        start = np.array([[-8, 3.0, 3.0]])
        self.assertEqual(len(plan_leg(flat, start, [8, 3, 3])), 2)
        self.assertGreater(len(plan_leg(yaw, start, [8, 3, 3])), 2)

    def test_tilted_box_is_not_its_bounding_box(self):
        w = World(fixture((0, 45, 0)))
        np.testing.assert_allclose(w.half[0], [2**1.5, 1, 2**1.5])
        self.assertAlmostEqual(w.centers[0, 2] - w.half[0, 2], 2)
        # The upper east corner of the enclosing AABB is empty.
        self.assertIsNone(contact(w, (2.3, 0, 7)))
        self.assertEqual(cast(w, (2.3, -5, 7), (0, 1, 0))[1], -1)
        self.assertEqual(contact(w, (-2.3, 0, 7)), ("A", "cargo"))
        self.assertEqual(cast(w, (-2, -5, 7), (0, 1, 0))[1], 1)
        self.assertEqual(contact(w, (0, -6, 5), (0, 6, 5)), ("A", "cargo"))
        self.assertIsNone(contact(w, (2.3, -6, 7), (2.3, 6, 7)))

    def test_compound_rotations_and_save_reload(self):
        scene = fixture((20, -40, 70))
        world = World(Scene.model_validate_json(scene.model_dump_json()))
        self.assertAlmostEqual(world.centers[0, 2] + world.tilted[0][:, 2].min(), 2)
        for unit, half in zip(world.axes[0].T, [3, 1, 1]):
            distance, face = cast(world, world.centers[0] + unit * (half + 1), -unit)
            self.assertEqual(face, 1)
            self.assertAlmostEqual(distance, 1)
        self.assertEqual(contact(world, world.centers[0]), ("A", "cargo"))

    def test_schema_default_and_invalid(self):
        item = fixture((0, 0, 0)).obstacles[0].model_dump()
        item.pop("rotation")
        self.assertEqual(Obstacle(**item).rotation, (0, 0, 0))
        for angles in ((0, 0), (float("inf"), 0, 0)):
            with self.assertRaises(ValidationError):
                Obstacle(**item, rotation=angles)

    def test_flipped_column_and_rock(self):
        for kind in ("column", "rock"):
            for axis, angles in ((0, (0, 90, 0)), (1, (-90, 0, 0))):
                scene = fixture(angles)
                obj = scene.obstacles[0]
                obj.kind, obj.w, obj.d, obj.h = kind, 2, 2, 6
                w = World(Scene.model_validate_json(scene.model_dump_json()))
                side = 1 - axis
                half = np.ones(3)
                half[axis] = 3
                np.testing.assert_allclose(w.half[0], half)
                center = np.array([0, 0, 3.0])
                np.testing.assert_allclose(w.centers[0], center)
                axial, lateral = np.eye(3)[axis], np.eye(3)[side]
                self.assertAlmostEqual(cast(w, center - axial * 5, axial)[0], 2)
                self.assertAlmostEqual(cast(w, center - lateral * 5, lateral)[0], 4)
                self.assertEqual(
                    cast(w, center - axial * 5 + lateral * 0.8 + [0, 0, 0.8], axial)[1],
                    -1,
                )
                self.assertIsNone(contact(w, center + lateral * 1.4 + [0, 0, 0.98]))
                self.assertIsNotNone(contact(w, center + 2.9 * axial))
                self.assertIsNotNone(
                    contact(w, center - lateral * 8, center + lateral * 8)
                )
                self.assertIsNone(
                    contact(
                        w,
                        center - lateral * 8 + [0, 0, 1.3],
                        center + lateral * 8 + [0, 0, 1.3],
                    )
                )

    def test_flipped_box_bounds_and_sensor(self):
        scene = fixture((0, 90, 0))
        scene.obstacles[0].kind = "box"
        w = World(Scene.model_validate_json(scene.model_dump_json()))
        np.testing.assert_allclose(w.half[0], (1, 1, 3))
        self.assertAlmostEqual(cast(w, (0, 0, 10), (0, 0, -1))[0], 2)
        self.assertIsNotNone(contact(w, (0, 0, 7.9)))
        self.assertIsNone(contact(w, (2, 0, 4)))
        scene.obstacles[0].rotation = (0, 15, 0)
        tilted = World(Scene.model_validate_json(scene.model_dump_json()))
        cargo = World(fixture((0, 15, 0)))
        np.testing.assert_allclose(tilted.half, cargo.half)
        np.testing.assert_allclose(tilted.centers, cargo.centers)
        self.assertEqual(
            cast(tilted, (2, 0, 10), (0, 0, -1)), cast(cargo, (2, 0, 10), (0, 0, -1))
        )
        self.assertIsNotNone(contact(tilted, (0, -5, 3), (0, 5, 3)))
        scene.obstacles[0].kind = "column"
        with self.assertRaises(ValidationError):
            Scene.model_validate_json(scene.model_dump_json())
