"""Check the on-board 3D occupancy map without access to a simulator scene."""

import unittest

from backend.voxel_planner import CELL, VoxelMap, cell


class VoxelTests(unittest.TestCase):
    def test_stacked_surfaces_preserve_the_gap_and_vertical_rays(self):
        grid = VoxelMap()
        grid.mark([(0, 0, -2), (0, 0, -1.25), (0, 0, 1.5)], -2)
        self.assertFalse(grid.occupied(*cell((0, 0, -2))))
        self.assertTrue(grid.occupied(*cell((0, 0, -1.25))))
        self.assertTrue(grid.occupied(*cell((0, 0, 1.5))))
        self.assertTrue(grid.clear((-12, 0, 0), (12, 0, 0)))
        self.assertFalse(grid.clear((0, 0, -7), (0, 0, 8)))
        self.assertEqual(grid.approach(0, 0, 0, 12), 3)
        self.assertEqual(set(grid.nearest_heights(0, 0, 6, -10, 10)), {3, 9})

    def test_diagonal_cannot_cross_a_blocked_corner(self):
        grid = VoxelMap()
        grid.mark([(5 * CELL, -2 * CELL, 0)], None)
        start, goal = (0, 0, 0), (1, 1, 1)
        self.assertFalse(grid.occupied(*start))
        self.assertFalse(grid.occupied(*goal))
        self.assertTrue(grid.occupied(1, 0, 0))
        self.assertFalse(grid.clear(start, goal))
        self.assertFalse(grid.clear(goal, start))
        path = grid.path(start, goal, -4, 4)
        self.assertGreater(len(path), 1)
        self.assertTrue(all(grid.clear(a, b) for a, b in zip([start] + path, path)))

    def test_replanning_after_a_new_return_uses_free_altitudes(self):
        grid = VoxelMap()
        start, goal = (0, -12, 0), (0, 12, 0)
        self.assertEqual(grid.path(start, goal, -6, 6), [goal])
        grid.mark([(x, 0, 0) for x in range(-6, 7)], None)
        for low, high in [(0, 6), (-6, 0)]:
            path = grid.path(start, goal, low, high)
            self.assertGreater(len(path), 1)
            self.assertTrue(all(low <= z <= high for _, _, z in path))
            self.assertTrue(any(abs(z) >= 3 for _, _, z in path))
            self.assertEqual(path[-1], goal)
            self.assertTrue(all(grid.clear(a, b) for a, b in zip([start] + path, path)))
