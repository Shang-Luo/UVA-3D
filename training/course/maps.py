"""Training-only transformations. Geometry and passage witnesses stay outside observations."""

import itertools
from dataclasses import dataclass
from random import Random

import numpy as np

from backend.geometry import REACH, World
from backend.model import Waypoint
from backend.problems import Problem, builtin
from backend.route_check import HALF_HEIGHT

from .schedule import FIELDS


@dataclass(frozen=True)
class Passage:
    kind: str
    x: float
    depth: float
    low: float
    high: float
    floor: float
    roof: float

    def inside(self, y, z):
        if self.kind == "wall":
            return y < self.low or y > self.high
        return self.low < y < self.high and self.floor < z < self.roof


def sections(p):
    rows = []
    result = []
    for o in p.obstacles:
        kind = o.id.split("-")[0]
        if kind == "wall":
            result.append(
                Passage(kind, o.x, o.w / 2, o.y - o.d / 2, o.y + o.d / 2, 0, p.ceiling)
            )
        if kind == "sill":
            result.append(
                Passage(
                    "gate", o.x, o.w / 2, o.y - o.d / 2, o.y + o.d / 2, o.h, o.h + 2.2
                )
            )
        if kind == "hurdle":
            result.append(
                Passage(kind, o.x, o.w / 2, -o.d / 2, o.d / 2, o.h, p.ceiling)
            )
        if kind == "overhang":
            result.append(Passage(kind, o.x, o.w / 2, -o.d / 2, o.d / 2, 0, o.z))
        if kind == "cargo" and o.y == o.z == 0:
            result.append(Passage(kind, o.x, o.w / 2, -o.d / 2, o.d / 2, o.h, 2 * o.h))
        if kind == "bamboo":
            if not rows or abs(rows[-1][0].x - o.x) > 1:
                rows.append([])
            rows[-1].append(o)
    for row in rows:
        row.sort(key=lambda s: s.y)
        a, b = max(itertools.pairwise(row), key=lambda pair: pair[1].y - pair[0].y)
        left = min(s.x - s.w / 2 for s in row)
        right = max(s.x + s.w / 2 for s in row)
        result.append(
            Passage(
                "bamboo",
                (left + right) / 2,
                (right - left) / 2,
                a.y + a.d / 2,
                b.y - b.d / 2,
                0,
                p.ceiling,
            )
        )
    return sorted(result, key=lambda s: s.x)


class Crossing:
    """Require a forward opening crossing and clearance of the rear face, in order."""

    def __init__(self, problem):
        self.planes = sections(problem)
        self.passed = 0
        self.entered = False
        self.side = 0
        self.wide = None

    def update(self, before, after):
        if self.passed == len(self.planes):
            return
        gate = self.planes[self.passed]
        x = gate.x
        if before[0] < x <= after[0]:
            _, y, z = before + (after - before) * (
                (x - before[0]) / (after[0] - before[0])
            )
            self.entered = bool(gate.inside(y, z))
            if gate.kind == "wall" and self.entered and not self.side:
                self.side = 1 if y > gate.high else -1
                if gate.low + gate.high:
                    self.wide = bool((gate.low + gate.high) * self.side < 0)
        if after[0] < x:
            self.entered = False
        if self.entered and after[0] >= x + gate.depth + REACH + 0.2:
            self.passed += 1
            self.entered = False


def _field(p, case, field):
    width, end = FIELDS[field]
    if case not in ("straight", "wall"):
        width = 12.2 if case == "container_portal" else 13
    length = -p.start[0] * 2
    for o in p.obstacles:
        if not o.id.startswith("boundary-"):
            continue
        if o.x == 0:
            o.y = np.sign(o.y) * (width / 2 + 0.25)
            o.w = round(length + 2 * end + 1, 4)
        else:
            o.x = round(float(np.sign(o.x)) * (length / 2 + end + 0.25), 4)
            o.d = width


def _gates(p, shape):
    frames = [o for o in p.obstacles if o.id.startswith("sill-")]
    if shape == "pair":
        p.obstacles = [
            o
            for o in p.obstacles
            if o.id.startswith("boundary-") or o.x != frames[-1].x
        ]
        frames = frames[:2]
    for i, sill in enumerate(frames):
        x, y, z, d = sill.x, sill.y, sill.h + 1.1, sill.d
        if shape in ("wide", "medium"):
            y, z, d = 0, 2.5, 4 if shape == "wide" else 3.2
        elif shape in ("aligned", "spread"):
            x = (-5, 5)[i] if shape == "aligned" else x
            y, z = 0, 2.5
        elif shape in ("level", "pair"):
            y, z = np.sign(y) * (1 if shape == "pair" else abs(y)), 2.5
            if shape == "pair":
                x = (-5, 5)[i]
        frame = [
            o
            for o in p.obstacles
            if o.x == sill.x and o.id.startswith(("jamb-", "sill-", "lintel-"))
        ]
        left, right, foot, top = frame
        for o in frame:
            o.x = x
        left.y, left.d = (y - d / 2 - 6.5) / 2, 6.5 + y - d / 2
        right.y, right.d = (y + d / 2 + 6.5) / 2, 6.5 - y - d / 2
        foot.y = top.y = y
        foot.d = top.d = d
        foot.h = z - 1.1
        top.z, top.h = z + 1.1, p.ceiling + 0.5 - (z + 1.1)


def _geometry(p, case, shape, rng):
    if shape == "original":
        return

    def omit(*tags):
        p.obstacles = [o for o in p.obstacles if not o.id.startswith(tags)]

    if case == "wall":
        wall = p.obstacles[0]
        wall.d = float(shape)
        wall.y = round(rng.uniform(-0.45, 0.45), 3)
    elif case == "over_under":
        if shape in ("rise", "below"):
            omit("hurdle-")
        if shape in ("rise", "above"):
            omit("overhang-")
    elif case.startswith("gate_") and case != "gate_forest":
        _gates(p, shape)
    elif case == "bamboo":
        n = int(shape[-1])
        rows = [o for o in p.obstacles if o.id.startswith("bamboo-")]
        border = [o for o in p.obstacles if o.id.startswith("boundary-")]
        p.obstacles = []
        for i in range(n):
            row = rows[i * 9 : i * 9 + 9]
            # Preserve the outside stems. Widen only the designed gap.
            j = max(range(len(row) - 1), key=lambda k: row[k + 1].y - row[k].y)
            if n < 3:
                side = j if row[j].y > 0 else j + 1
                if n == 1:
                    del row[j : j + 2]
                else:
                    row.pop(side)
            for o in row:
                o.x += (5 - n) * 3.25
            p.obstacles.extend(row)
        p.obstacles.extend(border)
    elif case == "container_portal":
        p.start = (p.start[0], 0, p.start[2])
        g = p.waypoints[-1]
        g.position = (g.position[0], 0, g.position[2])
    elif case == "gate_forest":
        p.obstacles = [
            o
            for o in p.obstacles
            if o.id.startswith("boundary-") or o.x < -13 or abs(o.x) < 1
        ]
    elif case == "mission":
        if shape in ("takeoff", "gates"):
            omit("hurdle-", "overhang-")
        if shape in ("takeoff", "vertical"):
            omit("sill-", "lintel-", "jamb-")


def wall_points(o, rng):
    # A central wall leaves equal clearances. Break the tie before mirroring.
    sign = -1 if o.y > 0 else 1 if o.y < 0 else rng.choice([-1, 1])
    y = o.y + sign * (o.d / 2 + 1.35)
    return [(o.x + dx, y, 2.5) for dx in (-2, 2)]


def guides(p, lesson, rng):
    if lesson.guide == "none":
        return []
    if lesson.number == 1:
        return [(x, int(lesson.geometry[-1]), p.start[2]) for x in (-2, 2)]
    if lesson.geometry == "rise":
        return [(-4, 0, 4.15), (4, 0, 1.15)]
    if lesson.geometry == "takeoff":
        return [(-19, 0, 2.5), (18, 0, 2.5)]
    if lesson.case == "wall":
        points = wall_points(p.obstacles[0], rng)
    else:
        points = []
        for s in sections(p):
            y, z = (s.low + s.high) / 2, (s.floor + s.roof) / 2
            if s.kind == "cargo":
                offsets = (-s.depth - 1, 0, s.depth + 1)
            elif lesson.case == "gate_one":
                offsets = (-1.7, 0, 1.7)
            else:
                offsets = (0,)
            points.extend((s.x + dx, y, z) for dx in offsets)
    match lesson.guide:
        case "entry" | "first":
            return points[:1]
        case "center":
            return points[1:2]
        case "front":
            return points[:-1]
        case "far":
            return points[-1:]
        case "alternate":
            return points[::2]
        case _:
            return points


def _check_wall(p):
    # Only check a fully guided path. Removing the exit deliberately leaves
    # an unplanned leg to the goal, even when that straight leg is blocked.
    world = World(p.scene())
    start = np.asarray(p.start)
    for goal in p.waypoints:
        delta = np.subtract(goal.position, start)
        if any(
            world.sweep_part(j, start, delta, REACH + 0.10, HALF_HEIGHT + 0.10)
            for j in range(len(world.objects))
        ):
            raise ValueError("绕墙辅助路线净空不足")
        start = np.asarray(goal.position)


def build(lesson, case, seed, mirror, mode, experiment="T3"):
    p = builtin(case, seed)
    rng = Random(f"guide:{seed}")
    field = 4 if experiment == "T0" else lesson.field
    if field != 4:
        _field(p, case, field)
    _geometry(p, case, lesson.geometry, rng)
    pts = guides(p, lesson, rng) if mode in "AB" else []
    radius = (
        0.60 if lesson.number <= 2 or (lesson.number >= 10 and field == 0) else 0.45
    )
    helpers = [Waypoint(kind="transit", position=pos, radius=radius) for pos in pts]
    ids = {id(w) for w in helpers}
    p.waypoints = sorted(p.waypoints + helpers, key=lambda w: w.position[0])
    aux = [i for i, w in enumerate(p.waypoints) if id(w) in ids]
    if mirror:
        x, y, z = p.start
        p.start = (x, -y, z)
        for o in p.obstacles:
            o.y = -o.y
        for w in p.waypoints:
            x, y, z = w.position
            w.position = (x, -y, z)
    if mirror or pts or not lesson.official or field != 4:
        p = Problem.model_validate(p.model_dump())
    if case == "wall" and len(pts) == 2:
        _check_wall(p)
    return p, aux
