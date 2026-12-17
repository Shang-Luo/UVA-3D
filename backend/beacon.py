"""On-board navigation. The only coordinate frame here starts at launch.

A stationary transmitter gives a fresh relative fix at each scan. Differencing
fixes from the *same* transmitter registers returns without a GPS or scene map.
"""

import heapq
import math
from dataclasses import dataclass

import numpy as np

CELL = 0.25
VOXEL = 0.15
MAX_POINTS = 40000
MOVES = [(x, y, math.hypot(x, y)) for x in (-1, 0, 1) for y in (-1, 0, 1) if x or y]
# Dilate measured surfaces for rotors, sampling gaps, tracking and rounding.
CLEARANCE = [(x, y) for x in range(-5, 6) for y in range(-5, 6) if x * x + y * y <= 20]


@dataclass(frozen=True)
class Signal:
    relative: tuple[float, float, float]
    kind: str
    radius: float


def cell(p):
    return round(p[0] / CELL), round(p[1] / CELL)


def clear(a, b, occupied):
    n = max(1, math.ceil(math.dist(a, b) * 3))
    return all(
        (round(a[0] + (b[0] - a[0]) * i / n), round(a[1] + (b[1] - a[1]) * i / n))
        not in occupied
        for i in range(1, n + 1)
    )


def path(start, goal, occupied):
    """Bounded A* through currently unoccupied cells, then line-of-sight pruning."""
    if goal in occupied:
        return []
    if clear(start, goal, occupied):
        return [goal]
    queue = [(0, 0, start)]
    cost = {start: 0}
    parent = {}
    while queue and len(cost) < 24000:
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
                while j > 0 and clear(chain[i], chain[j - 1], occupied):
                    j -= 1
                route.append(chain[j])
                i = j
            return route
        x, y = current
        for dx, dy, d in MOVES:
            nxt = x + dx, y + dy
            if nxt in occupied or cost.get(nxt, math.inf) <= g + d:
                continue
            if dx and dy and ((x + dx, y) in occupied or (x, y + dy) in occupied):
                continue
            parent[nxt] = current
            cost[nxt] = g + d
            heapq.heappush(queue, (g + d + 1.08 * math.dist(nxt, goal), g + d, nxt))
    return []


class Navigator:
    def __init__(self, cruise, rest_height):
        self.speed = min(cruise, 2.0)
        self.rest = rest_height
        self.here = np.zeros(3)
        self.velocity = np.zeros(3)
        self.phase = "navigate"
        self.goal = None
        self.floor = None
        self.points = {}
        self.pending = []
        self.route = []
        self.occupied = set()
        self.band = None
        self.destination = None
        self.last_fix = None
        self.motion = np.zeros(3)

    def lock(self, signal):
        # Re-anchor on handover before differencing the next signal.
        self.goal = self.here + signal.relative
        self.destination = self.goal.copy()
        self.route = []
        self.band = None
        if signal.kind == "land":
            self.floor = self.goal[2]
            self.destination[2] = max(self.here[2], self.floor + 2.5)
        if self.phase == "landed":
            self.phase = "takeoff"
            self.lift = min(self.floor + 2.5, self.destination[2])
        else:
            self.phase = "navigate"

    def fix(self, signal, now):
        if self.goal is None:
            self.lock(signal)
        p = self.goal - signal.relative
        if self.last_fix is not None and now > self.last_fix:
            self.motion = (p - self.here) / (now - self.last_fix)
        self.here = p
        self.last_fix = now

    def scan(self, returns):
        # Bound memory. Publish only new voxels, in the launch frame.
        hits = returns + self.here
        keys = np.rint(hits / VOXEL).astype(int).tolist()
        fresh = []
        for key, p in zip(keys, hits.tolist()):
            k = tuple(key)
            if k not in self.points:
                self.points[k] = p
                self.pending.append(p)
                fresh.append(p)
        if len(self.points) > MAX_POINTS:
            self.points = dict(list(self.points.items())[-35000:])
            self.band = None
        if len(self.pending) > MAX_POINTS:
            self.pending = self.pending[-MAX_POINTS:]
        if self.band is not None:
            self.mark(fresh)

    def mark(self, points):
        bottom, top = self.band
        for x, y, z in points:
            if bottom <= z <= top:
                a, b = cell((x, y))
                self.occupied.add((a, b))

    def grid(self, signal):
        if self.band is None:
            lo = min(self.here[2], self.destination[2]) - 0.32
            if signal.kind == "land":
                # Include short obstacles beneath the descent corridor.
                lo = self.floor + 0.04
            self.band = lo, max(self.here[2], self.destination[2]) + 0.32
            self.occupied.clear()
            self.mark(self.points.values())
        return {(a + i, b + j) for a, b in self.occupied for i, j in CLEARANCE}

    def vertical_hazard(self, low, high):
        x, y = self.here[:2]
        return any(
            low <= c <= high and (x - a) ** 2 + (y - b) ** 2 <= 0.68**2
            for a, b, c in self.points.values()
        )

    def fly(self, signal, now):
        self.velocity = np.zeros(3)
        if self.phase == "landed":
            return now - self.touch_time >= 1
        if self.phase == "takeoff":
            if self.vertical_hazard(self.here[2], self.lift + 0.32):
                self.phase = "blocked"
                return False
            dz = self.lift - self.here[2]
            if dz > 0.06:
                self.velocity[2] = min(1.1, dz * 1.6)
                return False
            self.phase = "navigate"
        if (
            signal.kind == "transit"
            and np.linalg.norm(signal.relative) <= signal.radius
        ):
            return True
        if self.phase == "descending":
            if self.vertical_hazard(self.floor + 0.04, self.here[2]):
                self.phase = "blocked"
                return False
            dz = -signal.relative[2] - self.rest
            self.velocity[2] = -min(0.85, max(0.12, dz * 1.4))
            self.velocity[:2] = 1.25 * (self.destination - self.here)[:2]
            return False

        occupied = self.grid(signal)
        start = cell(self.here)
        goal = cell(self.destination)
        if goal in occupied:
            # A pad may have a covered centre. Aim inside its usable disk.
            if signal.kind == "land":
                n = math.ceil(signal.radius / CELL)
                gx, gy = cell(self.goal)
                options = (
                    (a, b)
                    for a in range(gx - n, gx + n + 1)
                    for b in range(gy - n, gy + n + 1)
                    if (a, b) not in occupied
                    and math.dist((a * CELL, b * CELL), self.goal[:2])
                    <= signal.radius - 0.08
                )
                choice = min(
                    options, key=lambda p: math.dist(p, (gx, gy)), default=None
                )
                if choice is not None:
                    self.destination[:2] = np.multiply(choice, CELL)
                    self.route = []
                    goal = choice
            if goal in occupied:
                self.phase = "blocked"
                return False
        while len(self.route) > 1 and math.dist(self.route[0], start) <= 1:
            self.route.pop(0)
        if not self.route or any(
            not clear(a, b, occupied) for a, b in zip([start] + self.route, self.route)
        ):
            self.route = path(start, goal, occupied)
        if not self.route:
            self.phase = "blocked"
            return False
        error = self.destination - self.here
        if (
            signal.kind == "land"
            and np.linalg.norm(error) < min(0.08, signal.radius * 0.45)
            and np.linalg.norm(self.motion) < 0.13
        ):
            self.phase = "descending"
            self.route = []
            return False
        if len(self.route) > 1:
            error[:2] = np.multiply(self.route[0], CELL) - self.here[:2]
        self.velocity = error * min(1.55, self.speed / max(1e-6, np.linalg.norm(error)))
        return False

    def touchdown(self, now):
        self.velocity[:] = 0
        self.phase = "landed"
        self.touch_time = now
