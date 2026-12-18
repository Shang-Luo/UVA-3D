"""Editor-only clearance of a stationary aircraft at a waypoint."""

import math
from collections import deque

import numpy as np
from pydantic import Field, model_validator

from .geometry import REACH, REST_HEIGHT, World
from .model import MAP_HALF, Model, Scene, Waypoint

# The preview and validation use the same rotor envelope for every yaw.
HALF_HEIGHT = 0.32
STATIONARY = np.zeros(3)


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


def conflicts(world, centers):
    """Test occupancy at the displayed pose, with no incoming or outgoing leg."""
    below = np.flatnonzero(centers[:, 2] <= HALF_HEIGHT)
    if below.size:
        return f"{world.ids[below[0]]} 离地空间不足"
    near = (
        np.abs(centers[:, None] - world.centers)
        <= world.half + [REACH, REACH, HALF_HEIGHT]
    ).all(axis=2)
    for i, j in zip(*np.nonzero(near)):
        if world.sweep_part(j, centers[i], STATIONARY, REACH, HALF_HEIGHT):
            return f"{world.ids[i]} 与 {world.objects[j].id} 重叠"
    return ""


def touchdown_center(world, centers, radius):
    """Find one shared XY offset keeping every displayed rest pose clear."""
    center = centers[0]
    offsets = centers - center
    near = np.argwhere(
        (
            np.abs(world.centers - centers[:, None])
            <= world.half + [radius + REACH, radius + REACH, HALF_HEIGHT]
        ).all(axis=2)
    )

    def occupied(pair, x, y):
        i, j = pair
        return world.sweep_part(
            j,
            np.array([x, y, REST_HEIGHT]) + offsets[i],
            STATIONARY,
            REACH,
            HALF_HEIGHT,
        )

    # Refine just the boundary of the obstructed region. All collision
    # primitives are convex, so a single obstacle covering all four corners
    # of a square also covers its interior.
    queue = deque([(0.0, 0.0, radius)])
    while queue:
        dx, dy, h = queue.popleft()
        if math.hypot(max(0, abs(dx) - h), max(0, abs(dy) - h)) > radius:
            continue
        x, y = center[0] + dx, center[1] + dy
        if max(abs(x), abs(y)) > MAP_HALF + h:
            continue
        scale = radius / max(radius, math.hypot(dx, dy))
        a, b = np.clip(center[:2] + np.array([dx, dy]) * scale, -MAP_HALF, MAP_HALF)
        blocker = next((pair for pair in near if occupied(pair, a, b)), None)
        if blocker is None:
            return (a, b, REST_HEIGHT)
        if h <= 0.01 or all(
            occupied(blocker, x + i, y + j) for i in (-h, h) for j in (-h, h)
        ):
            continue
        r = h / 2
        queue.extend((dx + i, dy + j, r) for i in (-r, r) for j in (-r, r))
    return None


def check_route(req: RouteRequest):
    scene = req.scene
    world = World(scene)
    starts = np.array([d.start for d in scene.drones], float)
    offsets = starts - starts[0]
    a, b = world.pairs
    separation = np.abs(offsets[a] - offsets[b])
    horizontal_overlap = np.linalg.norm(separation[:, :2], axis=1) <= 2 * REACH
    flight_overlap = horizontal_overlap & (separation[:, 2] <= 2 * HALF_HEIGHT)

    def evaluate(index, position):
        point = scene.waypoints[index]
        landing = isinstance(point, Waypoint) and point.kind == "land"
        centers = position + offsets
        if landing:
            centers[:, 2] = REST_HEIGHT
        overlap = np.flatnonzero(horizontal_overlap if landing else flight_overlap)
        if position[2] > scene.ceiling.limit:
            reason = f"航点超过禁飞高度 {scene.ceiling.height:g} m"
        elif overlap.size:
            k = overlap[0]
            reason = f"{world.ids[a[k]]} 与 {world.ids[b[k]]} 的占用范围重叠"
        elif landing:
            candidate = touchdown_center(world, centers, point.radius)
            reason = "降落范围内没有足够的着地空间" if candidate is None else ""
            if candidate is not None:
                centers += candidate - centers[0]
        else:
            reason = conflicts(world, centers)
        return {
            "valid": not reason,
            "reason": reason,
            "position": position.tolist(),
            "centers": centers.tolist(),
            "radius": REACH,
            "halfHeight": HALF_HEIGHT,
            "limited": False,
        }

    def coordinates(index):
        point = scene.waypoints[index]
        return np.array(point.position if isinstance(point, Waypoint) else point, float)

    if req.index < 0:
        # Explicit batch check with no selected point. Each test is independent.
        reason = ""
        for index in range(len(scene.waypoints)):
            result = evaluate(index, coordinates(index))
            if not result["valid"]:
                reason = f"航点 {index + 1} · " + result["reason"]
                break
        return {
            "valid": not reason,
            "reason": reason,
            "position": None,
            "centers": [],
            "radius": REACH,
            "halfHeight": HALF_HEIGHT,
            "limited": False,
        }

    goal = coordinates(req.index)
    answer = evaluate(req.index, goal)
    if answer["valid"] or req.axis is None:
        return answer
    # Grid moves are atomic. For free motion test only the candidate pose
    # while retreating to the last valid centimetre on the dragged axis.
    target = goal[req.axis]
    origin = req.origin
    goal[req.axis] = origin
    best = evaluate(req.index, goal)
    if not req.snap and best["valid"]:
        sign = 1 if target > origin else -1
        low, high = 0, math.ceil(abs(target - origin) * 100)
        while high - low > 1:
            step = (low + high) // 2
            goal[req.axis] = round(origin + sign * step / 100, 8)
            trial = evaluate(req.index, goal)
            if trial["valid"]:
                low, best = step, trial
            else:
                high = step
    best.update(limited=True, reason=answer["reason"])
    return best
