"""Three-dimensional, known-map planner for a rigid formation."""

from heapq import heappop, heappush
from itertools import product

import numpy as np

from .geometry import REACH
from .model import MAP_HALF

# Expand the swept formation for rotors and tracking errors at turns.
MARGIN = np.array([REACH + 0.4, REACH + 0.4, 0.55])
# Eight corners plus a point on each of the twelve edges. An edge point
# permits a short climb over a long wall even if both ends are off the map.
FEATURES = np.array([p for p in product((-1, 0, 1), repeat=3) if p.count(0) <= 1])


def intersections(start, ends, low, high):
    """Clip whole 3D segments against closed boxes. Rows are segments."""
    delta = ends[:, None, :] - start
    fixed = delta == 0
    divisor = np.where(fixed, 1, delta)
    a, b = (low - start) / divisor, (high - start) / divisor
    outside = fixed & ((start < low) | (start > high))
    enter = np.where(fixed, -np.inf, np.minimum(a, b)).max(axis=2)
    leave = np.where(fixed, np.inf, np.maximum(a, b)).min(axis=2)
    return (np.maximum(enter, 0) <= np.minimum(leave, 1)) & ~outside.any(axis=2)


def detour(start, goal, low, high, min_z, max_z):
    delta = goal - start
    t = ((low + high) / 2 - start) @ delta / max(1e-12, delta @ delta)
    reference = np.clip(start + np.clip(t[:, None], 0, 1) * delta, low, high)
    points = np.where(
        FEATURES < 0,
        low[:, None] - 0.05,
        np.where(FEATURES > 0, high[:, None] + 0.05, reference[:, None]),
    ).reshape(-1, 3)
    allowed = (
        (np.abs(points[:, :2]) <= MAP_HALF).all(axis=1)
        & (points[:, 2] >= min_z)
        & (points[:, 2] <= max_z)
    )
    nodes = np.vstack([start, goal, np.unique(points[allowed], axis=0)])
    distance = np.full(len(nodes), np.inf)
    distance[0] = 0
    parent = np.full(len(nodes), -1)
    visited = np.zeros(len(nodes), dtype=bool)
    heuristic = np.linalg.norm(nodes - goal, axis=1)
    queue = [(0, 0)]
    while queue:
        _, current = heappop(queue)
        if visited[current]:
            continue
        if current == 1:
            route = [1]
            while route[-1] != 0:
                route.append(parent[route[-1]])
            return nodes[route[::-1]].tolist()
        visited[current] = True
        cost = distance[current] + np.linalg.norm(nodes - nodes[current], axis=1)
        candidates = np.flatnonzero(~visited & (cost < distance))
        hits = intersections(nodes[current], nodes[candidates], low, high)
        for j in candidates[~hits.any(axis=1)]:
            distance[j] = cost[j]
            parent[j] = current
            heappush(queue, (cost[j] + heuristic[j], j))
    return []


def plan_leg(world, positions, goal):
    """Find a visible 3D polyline, adding blockers to the graph as needed."""
    start = positions[0]
    goal = np.asarray(goal, dtype=float)
    offsets = positions - start
    lower, upper = offsets.min(axis=0), offsets.max(axis=0)
    min_z, max_z = 0.4 - lower[2], 60 - upper[2]
    if not min_z <= goal[2] <= max_z:
        return []
    low = world.centers - world.half - upper - MARGIN
    high = world.centers + world.half - lower + MARGIN
    if any(((p >= low) & (p <= high)).all(axis=1).any() for p in (start, goal)):
        return []

    route = [start.tolist(), goal.tolist()]
    active = np.zeros(len(low), dtype=bool)
    while route:
        # A detour can encounter a different obstacle. Check every segment
        # against the whole scene before returning the path to the engine.
        hits = intersections(
            np.array(route[:-1])[:, None, :], np.array(route[1:]), low, high
        ).any(axis=0)
        if not hits.any():
            return route
        if not (hits & ~active).any():
            break
        active |= hits
        route = detour(start, goal, low[active], high[active], min_z, max_z)
    return []
