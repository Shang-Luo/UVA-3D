"""Bounded 3D search in a sparse, launch-relative map of LiDAR hits."""

import heapq
import math
from itertools import product

CELL = 0.25
Z_COST = 1.35
MAX_NODES = 32000
# A launch and any other flight point differ by at most 60 m in altitude.
Z_LIMIT = round(60 / CELL)
# Enclose the rotor disk plus tracking, sensor sampling and rounding error.
FOOTPRINT = [(x, y) for x in range(-4, 5) for y in range(-4, 5) if x * x + y * y <= 20]
PADDING = 2


def cell(p):
    return tuple(round(float(v) / CELL) for v in p)


def distance(x, y, z):
    return math.sqrt(x * x + y * y + (z * Z_COST) ** 2)


def neighbors():
    for step in product((-1, 0, 1), repeat=3):
        if not any(step):
            continue
        # A diagonal also touches the adjacent edges/faces of the voxel.
        sides = tuple(
            s
            for s in product(*[(0, d) if d else (0,) for d in step])
            if any(s) and s != step
        )
        yield (*step, distance(*step), sides)


MOVES = tuple(neighbors())


class VoxelMap:
    """Each XY key stores a bit per occupied height, not a solid column."""

    def __init__(self):
        self.seen = set()
        self.columns = {}

    def mark(self, points, ground):
        for p in points:
            # The flat floor is handled as a height limit, not a wall.
            if ground is not None and p[2] <= ground + 0.002:
                continue
            key = cell(p)
            if key in self.seen:
                continue
            self.seen.add(key)
            x, y, z = key
            bottom = max(-Z_LIMIT, z - PADDING)
            top = min(Z_LIMIT, z + PADDING)
            if top < bottom:
                continue
            mask = ((1 << (top - bottom + 1)) - 1) << (bottom + Z_LIMIT)
            for dx, dy in FOOTPRINT:
                xy = x + dx, y + dy
                self.columns[xy] = self.columns.get(xy, 0) | mask

    def occupied(self, x, y, z):
        return self.columns.get((x, y), 0) & (1 << (z + Z_LIMIT))

    def approach(self, x, y, base, top):
        """Highest cell with a clear descent to the pad, capped at top."""
        above = self.columns.get((x, y), 0) >> (base + Z_LIMIT)
        if not above:
            return top
        first = (above & -above).bit_length() - 1
        return min(top, base + first - 1)

    def nearest_heights(self, x, y, z, bottom, top):
        """Find free cells next to the requested height without scanning a column."""
        mask = ((1 << (top - bottom + 1)) - 1) << (bottom + Z_LIMIT)
        free = mask & ~self.columns.get((x, y), 0)
        split = 1 << (z + Z_LIMIT)
        below = free & (split - 1)
        above = free & ~(split - 1)
        if below:
            yield below.bit_length() - 1 - Z_LIMIT
        if above:
            yield (above & -above).bit_length() - 1 - Z_LIMIT

    def clear(self, a, b):
        """Walk the supercover of a 3D line, including ties at edges/corners."""
        lengths = [abs(v - u) for u, v in zip(a, b)]
        step = [1 if v > u else -1 for u, v in zip(a, b)]
        increment = [1 / n if n else math.inf for n in lengths]
        t = [d / 2 for d in increment]
        p = list(a)
        while (next_t := min(t)) < 1:
            axes = [i for i in range(3) if t[i] <= next_t + 1e-10]
            for mask in range(1, 1 << len(axes)):
                q = p.copy()
                for bit, i in enumerate(axes):
                    if mask & (1 << bit):
                        q[i] += step[i]
                if self.occupied(*q):
                    return False
            for i in axes:
                p[i] += step[i]
                t[i] += increment[i]
        return True

    def path(self, start, goal, bottom, top):
        """Weighted 26-neighbor A*, then shorten only over swept free cells."""
        if self.occupied(*goal):
            return []
        if self.clear(start, goal):
            return [goal]
        queue = [(0, 0, start)]
        cost = {start: 0}
        parent = {}
        gx, gy, gz = goal
        while queue and len(cost) < MAX_NODES:
            _, g, current = heapq.heappop(queue)
            if g > cost[current]:
                continue
            if current == goal:
                chain = [goal]
                while chain[-1] != start:
                    chain.append(parent[chain[-1]])
                route = []
                i = len(chain) - 1
                while i:
                    j = i - 1
                    while j and self.clear(chain[i], chain[j - 1]):
                        j -= 1
                    route.append(chain[j])
                    i = j
                return route
            x, y, z = current
            for dx, dy, dz, d, sides in MOVES:
                a, b, c = nxt = x + dx, y + dy, z + dz
                new = g + d
                if (
                    not bottom <= c <= top
                    or cost.get(nxt, math.inf) <= new
                    or self.occupied(a, b, c)
                ):
                    continue
                if any(self.occupied(x + i, y + j, z + k) for i, j, k in sides):
                    continue
                parent[nxt] = current
                cost[nxt] = new
                estimate = distance(gx - a, gy - b, gz - c)
                heapq.heappush(queue, (new + 1.25 * estimate, new, nxt))
        return []
