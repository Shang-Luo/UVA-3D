"""On-board navigation. The only coordinate frame here starts at launch.

A stationary transmitter gives a fresh relative fix at each scan. Differencing
fixes from the *same* transmitter registers returns without a GPS or scene map.
"""

import math
from dataclasses import dataclass

import numpy as np

from .voxel_planner import CELL, Z_LIMIT, VoxelMap, cell

VOXEL = 0.15
MAX_POINTS = 40000


@dataclass(frozen=True)
class Signal:
    relative: tuple[float, float, float]
    kind: str
    radius: float


class Navigator:
    def __init__(self, cruise, rest_height, max_climb=math.inf):
        self.speed = min(cruise, 2.0)
        # Platform-supplied vertical travel budget in the launch frame.
        self.max_climb = max_climb
        self.rest = rest_height
        self.here = np.zeros(3)
        self.velocity = np.zeros(3)
        self.phase = "navigate"
        self.goal = None
        self.floor = None
        self.points = {}
        self.pending = []
        self.route = []
        self.grid = VoxelMap()
        self.ground = None
        self.destination = None
        self.last_fix = None
        self.motion = np.zeros(3)

    def lock(self, signal):
        # Re-anchor on handover before differencing the next signal.
        self.goal = self.here + signal.relative
        self.destination = self.goal.copy()
        self.route = []
        if signal.kind == "land":
            self.floor = self.goal[2]
            if self.ground is None or abs(self.floor - self.ground) > 0.002:
                self.ground = self.floor
                self.grid = VoxelMap()
                self.grid.mark(self.points.values(), self.ground)
            self.destination[2] = min(
                self.max_climb, max(self.here[2], self.floor + 2.5)
            )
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
        # Infer the lower flight limit from repeated, coplanar low returns.
        # A landing transmitter also gives the exact launch-relative floor.
        rebuild = False
        if len(hits) and self.floor is None:
            low = float(hits[:, 2].min())
            if (
                low < self.here[2] - 0.1
                and (self.ground is None or low < self.ground - 0.002)
                and np.count_nonzero(hits[:, 2] < low + 0.002) >= 3
            ):
                self.ground = low
                rebuild = True
        if len(self.points) > MAX_POINTS:
            self.points = dict(list(self.points.items())[-35000:])
            rebuild = True
        if len(self.pending) > MAX_POINTS:
            self.pending = self.pending[-MAX_POINTS:]
        if rebuild:
            self.grid = VoxelMap()
        self.grid.mark(self.points.values() if rebuild else fresh, self.ground)

    def targets(self, radius):
        gx, gy, _ = cell(self.goal)
        n = math.ceil(radius / CELL)
        for x in range(gx - n, gx + n + 1):
            for y in range(gy - n, gy + n + 1):
                if math.dist((x * CELL, y * CELL), self.goal[:2]) <= radius:
                    yield x, y

    def transit_target(self, radius, bottom, top):
        # A surface can enter the tracking margin around a beacon. Keep the
        # fix intact and aim at a free voxel inside the acceptance sphere.
        gz = cell(self.goal)[2]
        best = None
        for x, y in self.targets(radius):
            for z in self.grid.nearest_heights(x, y, gz, bottom, top):
                p = (x * CELL, y * CELL, min(z * CELL, self.max_climb))
                d = math.dist(p, self.goal)
                if d < radius - 0.01:
                    candidate = (d, math.dist(p, self.here), p)
                    if best is None or candidate < best:
                        best = candidate
        if best is None:
            return False
        self.destination = np.array(best[2])
        self.route = []
        return True

    def landing_target(self, signal):
        # At flight time only, keep the final vertical descent free of returns.
        # If a roof covers the pad, approach underneath it when possible.
        gx, gy, base = cell(self.goal)
        x, y, z = cell(self.destination)
        if self.grid.approach(x, y, base, z) == z:
            return True
        options = [(gx, gy), *self.targets(signal.radius - 0.08)]
        c, _, a, b = max(
            (self.grid.approach(a, b, base, z), -math.dist((a, b), (gx, gy)), a, b)
            for a, b in options
        )
        if c < base + 3:
            return False
        self.destination[:2] = (
            self.goal[:2] if (a, b) == (gx, gy) else (a * CELL, b * CELL)
        )
        self.destination[2] = min(self.max_climb, c * CELL)
        self.route = []
        return True

    def vertical_hazard(self, low, high):
        x, y = self.here[:2]
        return any(
            low <= c <= high and (x - a) ** 2 + (y - b) ** 2 <= 0.68**2
            for a, b, c in self.points.values()
        )

    def route_position(self, node):
        # The highest voxel can straddle a non-grid-aligned flight ceiling.
        p = np.multiply(node, CELL)
        p[2] = min(p[2], self.max_climb)
        return p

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

        start = cell(self.here)
        goal = cell(self.destination)
        bottom, top = -Z_LIMIT, Z_LIMIT
        if self.ground is not None:
            bottom = min(start[2], goal[2], math.ceil((self.ground + 0.55) / CELL))
            top = max(start[2], goal[2], math.floor((self.ground + 60.0001) / CELL))
        if math.isfinite(self.max_climb):
            top = min(top, round(self.max_climb / CELL))
            bottom = min(bottom, top)
        if signal.kind == "land":
            if not self.landing_target(signal):
                self.phase = "blocked"
                return False
        elif self.grid.occupied(*goal) and not self.transit_target(
            signal.radius, bottom, top
        ):
            self.phase = "blocked"
            return False
        goal = cell(self.destination)
        while len(self.route) > 1 and math.dist(self.route[0], start) <= 0.7:
            self.route.pop(0)
        if not self.route or any(
            not self.grid.clear(a, b) for a, b in zip([start] + self.route, self.route)
        ):
            self.route = self.grid.path(start, goal, bottom, top)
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
            error = self.route_position(self.route[0]) - self.here
        self.velocity = error * min(1.55, self.speed / max(1e-6, np.linalg.norm(error)))
        return False

    def touchdown(self, now):
        self.velocity[:] = 0
        self.phase = "landed"
        self.touch_time = now
