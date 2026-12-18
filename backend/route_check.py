"""Static mission feasibility for the editor only. No data goes to Navigator."""

import math
from functools import lru_cache

import numpy as np
from pydantic import Field, model_validator

from .beacon import CELL, CLEARANCE
from .geometry import REACH, REST_HEIGHT, World
from .model import MAP_HALF, Model, Scene, Waypoint
from .planner import plan_leg

# Enclose all rotors for every yaw. Match the vertical band of the LiDAR planner.
HALF_HEIGHT = 0.32
SCAN_RADIUS = CELL * max(math.hypot(x, y) for x, y in CLEARANCE)
BEACON_MARGIN = np.array([SCAN_RADIUS, SCAN_RADIUS, HALF_HEIGHT])


class RouteRequest(Model):
    scene: Scene
    index: int = Field(ge=-1, le=59, default=-1)
    axis: int | None = Field(default=None, ge=0, le=2)
    origin: float | None = None
    snap: bool = False

    @model_validator(mode="after")
    def valid_move(self):
        if self.index >= len(self.scene.waypoints):
            raise ValueError("航点不存在")
        if self.axis is not None:
            if self.index < 0 or self.origin is None:
                raise ValueError("缺少拖动起点")
            point = self.scene.waypoints[self.index]
            ground = isinstance(point, Waypoint) and point.kind == "land"
            if self.axis == 2:
                if ground or not 0.4 <= self.origin <= 60:
                    raise ValueError("航点高度无效")
            elif abs(self.origin) > MAP_HALF:
                raise ValueError("拖动起点越界")
        return self


def landing_site(world, start, goal, radius, altitude):
    """Check the descent column. A clear patch inside the pad also works."""
    active = world.centers[:, 2] - world.half[:, 2] <= altitude + HALF_HEIGHT
    low = world.centers[active, :2] - world.half[active, :2] - SCAN_RADIUS
    high = world.centers[active, :2] + world.half[active, :2] + SCAN_RADIUS
    if not ((goal[:2] >= low) & (goal[:2] <= high)).all(axis=1).any():
        return goal[:2]
    # Alternative touchdown cells use exactly the launch-relative beacon grid.
    n = math.ceil(radius / CELL)
    square = np.mgrid[-n : n + 1, -n : n + 1].reshape(2, -1).T
    cells = start[:2] + (square + np.rint((goal[:2] - start[:2]) / CELL)) * CELL
    dist = np.linalg.norm(cells - goal[:2], axis=1)
    legal = (dist <= radius - 0.08) & (np.abs(cells) <= MAP_HALF).all(axis=1)
    for a, b in zip(low, high):
        legal &= ~((cells >= a) & (cells <= b)).all(axis=1)
        if not legal.any():
            return None
    return cells[np.argmin(np.where(legal, dist, np.inf))] if legal.any() else None


def check_route(req: RouteRequest):
    scene = req.scene
    world = World(scene)
    starts = np.array([d.start for d in scene.drones], float)
    offsets = starts - starts[0]
    points = [
        w
        if isinstance(w, Waypoint)
        else Waypoint(kind="transit", position=w, radius=0.4)
        for w in scene.waypoints
    ]
    goals = np.array([w.position for w in points], float)
    beacon = scene.algorithm == "beacon"

    # Cache unchanged legs during the one-dimensional boundary search.
    @lru_cache(maxsize=512)
    def leg(source, destination, landing):
        start = np.array(source)
        goal = np.array(destination)
        formation = start + offsets
        ends = goal + offsets
        below = np.flatnonzero(ends[:, 2] <= HALF_HEIGHT)
        if below.size:
            return f"{world.ids[below[0]]} 离地空间不足"
        if scene.algorithm == "formation":
            # Direct flight must clear the entire segment for every follower.
            delta = goal - start
            mid = (ends + formation) * 0.5
            near = (
                np.abs(mid[:, None] - world.centers)
                <= world.half + np.abs(delta) * 0.5 + [REACH, REACH, HALF_HEIGHT]
            ).all(axis=2)
            for i, j in zip(*np.nonzero(near)):
                if world.sweep_part(j, formation[i], delta, REACH, HALF_HEIGHT):
                    return f"{world.ids[i]} 直飞路径与 {world.objects[j].id} 冲突"
        else:
            # The editor uses the static map to find a geometric witness. The
            # beacon controller itself must still discover the route by LiDAR.
            options = (
                {"margin": BEACON_MARGIN, "floor": 0 if landing else None}
                if beacon
                else {}
            )
            if not plan_leg(world, formation, goal, **options):
                return "没有满足净空要求的通路"
        return ""

    a, b = world.pairs
    separation = np.abs(starts[a] - starts[b])
    overlap = (np.linalg.norm(separation[:, :2], axis=1) <= 2 * REACH) & (
        separation[:, 2] <= 2 * HALF_HEIGHT
    )

    def evaluate():
        pos = goals[req.index].copy() if req.index >= 0 else None
        approach = None
        if pos is not None and points[req.index].kind == "land":
            pos[2] = REST_HEIGHT

        def result(reason=""):
            return {
                "valid": not reason,
                "reason": reason,
                "position": goals[req.index].tolist() if req.index >= 0 else None,
                "centers": (pos + offsets).tolist() if pos is not None else [],
                "approach": approach,
                "radius": REACH,
                "halfHeight": HALF_HEIGHT,
                "limited": False,
            }

        if overlap.any():
            k = int(np.flatnonzero(overlap)[0])
            return result(f"{world.ids[a[k]]} 与 {world.ids[b[k]]} 的占用范围重叠")
        start = starts[0].copy()
        previous_land = False
        indices = list(range(len(points)))
        if scene.loop and len(points) > 1:
            indices.append(0)
        for j in indices:
            point = points[j]
            goal = goals[j].copy()
            land = point.kind == "land"
            if previous_land:
                start[2] = 2.5 if land else min(2.5, goal[2])
            if land:
                goal[2] = max(2.5, start[2])
                pad = landing_site(world, starts[0], goal, point.radius, goal[2])
                if j == req.index:
                    approach = float(goal[2])
                if pad is None:
                    return result(f"航点 {j + 1} 降落范围内没有可用的垂直通道")
                goal[:2] = pad
                if j == req.index:
                    pos[:2] = pad
            reason = leg(tuple(start), tuple(goal), land)
            if reason:
                return result(f"航点 {j + 1} · {reason}")
            start = goal
            previous_land = land
        return result()

    answer = evaluate()
    if answer["valid"] or req.axis is None:
        return answer
    # Snapping is atomic. For free motion retreat toward the start, keeping
    # the farthest validated position on this axis to centimetre precision.
    target = goals[req.index, req.axis]
    origin = req.origin
    goals[req.index, req.axis] = origin
    best = evaluate()
    if not req.snap and best["valid"]:
        sign = 1 if target > origin else -1
        low, high = 0, math.ceil(abs(target - origin) * 100)
        while high - low > 1:
            step = (low + high) // 2
            goals[req.index, req.axis] = round(origin + sign * step / 100, 8)
            trial = evaluate()
            if trial["valid"]:
                low, best = step, trial
            else:
                high = step
    best.update(limited=True, reason=answer["reason"])
    return best
