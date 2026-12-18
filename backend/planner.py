"""Plan one leg of a rigid formation in a known, static map."""

from heapq import heappop, heappush

import numpy as np

from .geometry import REACH
from .model import MAP_HALF

# Clearance for tracking errors while slowing into a turn.
MARGIN = REACH + 0.4


def visible(start, ends, low, high):
    """Test segments against every closed rectangle by clipping their t intervals."""
    delta = ends[:, None, :] - start
    fixed = delta == 0
    divisor = np.where(fixed, 1, delta)
    a, b = (low - start) / divisor, (high - start) / divisor
    outside = fixed & ((start < low) | (start > high))
    enter = np.where(fixed, -np.inf, np.minimum(a, b)).max(axis=2)
    leave = np.where(fixed, np.inf, np.maximum(a, b)).min(axis=2)
    hit = (np.maximum(enter, 0) <= np.minimum(leave, 1)) & ~outside.any(axis=2)
    return ~hit.any(axis=1)


def plan_leg(world, positions, goal, *, margin=MARGIN, floor=None):
    """A* on visible corners. Inflate obstacles by the entire formation's footprint.

    Treat round obstacles as bounding boxes and conservatively project every
    obstacle overlapping the leg's altitude range. Never assume a gap is safe
    merely because the leader fits. Return [] if no route is available.
    """
    start = positions[0]
    goal = np.asarray(goal, dtype=float)
    offsets = positions - start
    lower, upper = offsets.min(axis=0), offsets.max(axis=0)
    low = world.centers - world.half - upper - margin
    high = world.centers + world.half - lower + margin
    bottom = min(start[2], goal[2]) if floor is None else floor
    active = (low[:, 2] <= max(start[2], goal[2])) & (high[:, 2] >= bottom)
    low, high = low[active, :2], high[active, :2]
    direct = [start.tolist(), goal.tolist()]
    if not len(low) or visible(start[:2], goal[None, :2], low, high)[0]:
        return direct

    # Offset the vertices slightly so a tangent route clears the closed boxes.
    corners = np.vstack(
        [
            np.where(side, high + 0.02, low - 0.02)
            for side in ((0, 0), (0, 1), (1, 0), (1, 1))
        ]
    )
    corners = corners[(np.abs(corners) <= MAP_HALF).all(axis=1)]
    nodes = np.vstack([start[:2], goal[:2], corners])
    distance = np.full(len(nodes), np.inf)
    distance[0] = 0
    parent = np.full(len(nodes), -1)
    visited = np.zeros(len(nodes), dtype=bool)
    heuristic = np.linalg.norm(nodes - nodes[1], axis=1)
    queue = [(heuristic[0], 0)]
    while queue:
        _, current = heappop(queue)
        if visited[current]:
            continue
        if current == 1:
            route = [goal.tolist()]
            while parent[current] > 0:
                current = parent[current]
                route.append([*nodes[current].tolist(), float(start[2])])
            return [start.tolist(), *reversed(route)]
        visited[current] = True
        cost = distance[current] + np.linalg.norm(nodes - nodes[current], axis=1)
        candidates = np.flatnonzero(~visited & (cost < distance))
        for j in candidates[visible(nodes[current], nodes[candidates], low, high)]:
            distance[j] = cost[j]
            parent[j] = current
            heappush(queue, (cost[j] + heuristic[j], j))
    return []
