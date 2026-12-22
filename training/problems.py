"""Versioned single-aircraft problems and deterministic validation layouts."""

from hashlib import sha256
from math import dist
from random import Random
from typing import Literal

import numpy as np
from pydantic import Field, StrictInt, model_validator

from backend.geometry import World
from backend.model import (
    Aircraft,
    FlightCeiling,
    Height,
    Obstacle,
    Position,
    ProblemInfo,
    Scene,
    Waypoint,
)
from backend.route_check import RouteRequest, check_route, conflicts


class Problem(ProblemInfo):
    format: Literal["aeroswarm.problem"]
    version: StrictInt
    start: Position
    ceiling: Height
    obstacles: list[Obstacle] = Field(max_length=100)
    waypoints: list[Waypoint] = Field(min_length=1, max_length=60)

    def scene(self) -> Scene:
        return Scene(
            terrain="grid",
            problem=ProblemInfo(title=self.title, description=self.description),
            drones=[Aircraft(id="UAV-01", start=self.start, yaw=0)],
            obstacles=self.obstacles,
            waypoints=self.waypoints,
            loop=False,
            algorithm="custom",
            ceiling=FlightCeiling(enabled=True, height=self.ceiling),
        )

    @property
    def key(self):
        # Keep different imported problems' replays separate even for equal titles.
        return "user-" + sha256(self.model_dump_json().encode()).hexdigest()[:20]

    @model_validator(mode="after")
    def validate_problem(self):
        if self.version != 1:
            raise ValueError("仅支持题目协议版本 1")
        scene = self.scene()
        issue = scene.ceiling_issue() or conflicts(World(scene), np.array([self.start]))
        if issue:
            raise ValueError(issue)
        first = self.waypoints[0]
        axes = 2 if first.kind == "land" else 3
        if dist(self.start[:axes], first.position[:axes]) <= first.radius:
            raise ValueError("起点已在首个航点范围内")
        check = check_route(RouteRequest(scene=scene))
        if not check["valid"]:
            raise ValueError(check["reason"])
        return self


# Insertion order defines the UI and batch order. Training curricula and
# checkpoint metadata must never add tests to this list.
CASES = {
    "straight": ("直线飞行", "保持航向飞抵终点，测试点改变航程与飞行高度。"),
    "wall": (
        "绕墙飞行",
        "墙体高于限高，需从侧面绕行。墙的位置、宽度和偏向随种子变化。",
    ),
    "over_under": ("高低避障", "先越过低墙，再从悬墙下穿。墙顶和下沿高度随种子变化。"),
    "gate_one": ("窄门飞行", "穿过偏离直线的门洞。门洞位置、高度和净宽随种子变化。"),
    "gate_pair": (
        "串联双窄门飞行",
        "依次穿过同轴双门。门距、横向偏移和高度随种子变化。",
    ),
    "gate_offset": (
        "错位三窄门飞行",
        "连续穿过左右交替的三道窄门。偏向、偏移量和高度随种子变化。",
    ),
    "bamboo": ("竹林穿越", "穿过五排交错的竹柱。柱距、纵向位置和缺口随种子变化。"),
    "container_portal": (
        "集装箱穿越洞口",
        "升高后穿过三层集装箱中部的长洞。堆垛位置、起终点偏移随种子变化。",
    ),
    "gate_forest": (
        "窄门+竹林+窄门",
        "穿过入口窄门、三排竹柱和出口窄门。门洞和竹林布局随种子变化。",
    ),
    "mission": (
        "多任务协同",
        "单机依次完成穿门、降落、自动复飞、高低避障、穿门和最终降落。门位、降落点和墙高随种子变化。",
    ),
}


def builtin(case: str, seed: int) -> Problem:
    title, description = CASES[case]
    rng = Random(seed)

    def sample(lo, hi):
        return round(rng.uniform(lo, hi), 3)

    side = rng.choice([-1, 1])
    half = 6.5
    limit = 5.0
    length = 18
    start_y = end_y = 0
    altitude = 2.5
    obstacles, goals = [], []

    def block(tag, x, y, w, d, bottom, top, kind="box"):
        obstacles.append(
            Obstacle(
                id=f"{tag}-{len(obstacles) + 1:02}",
                kind=kind,
                x=round(x, 4),
                y=round(y, 5),
                z=round(bottom, 4),
                w=round(w, 4),
                d=round(d, 4),
                h=round(top - bottom, 4),
            )
        )

    def target(x, y, z, *, land=False):
        goals.append(
            Waypoint(
                kind="land" if land else "transit",
                position=(x, y, z),
                radius=0.7 if land else 0.45,
            )
        )

    def gate(x, y, z, width=2.4):
        # Side jambs seal the whole section. Only the opening is traversable.
        a, b = y - width / 2, y + width / 2
        block("jamb", x, (a - half) / 2, 0.65, a + half, 0, limit + 0.5)
        block("jamb", x, (b + half) / 2, 0.65, half - b, 0, limit + 0.5)
        block("sill", x, y, 0.65, width, 0, z - 1.1)
        block("lintel", x, y, 0.65, width, z + 1.1, limit + 0.5)

    def high_low(center):
        block("hurdle", center - 4, 0, 0.8, 2 * half, 0, sample(2.95, 3.35))
        block("overhang", center + 4, 0, 0.8, 2 * half, sample(1.9, 2.25), limit + 0.5)

    def grove(rows):
        # Adjacent stems leave < 0.5 m, including at the walls. Omit two
        # consecutive stems per row to form one navigable, staggered gap.
        for i, x in enumerate(rows):
            sign = side * (-1) ** i
            y0 = sign * rng.choice([1.8, 3.0])
            for j in range(-5, 6):
                if abs(1.2 * j - y0) < 1:
                    continue
                block(
                    "bamboo",
                    x + sample(-0.25, 0.25),
                    1.2 * j + sample(-0.05, 0.05),
                    0.95,
                    0.95,
                    0,
                    limit + sample(0.35, 1.25),
                    "column",
                )

    if case == "straight":
        length = sample(12, 22)
        altitude = sample(1.7, 3.5)
    elif case == "wall":
        block(
            "wall",
            sample(-0.6, 0.6),
            side * sample(0.55, 1.45),
            0.8,
            sample(6, 7.4),
            0,
            limit + 0.5,
        )
    elif case == "over_under":
        length = 24
        high_low(0)
    elif case == "gate_one":
        gate(0, side * sample(1.7, 2.7), sample(1.95, 3.05), sample(2.2, 2.6))
    elif case == "gate_pair":
        length = 26
        gap, y, z = sample(4, 5.5), side * sample(1.8, 2.7), sample(2, 3)
        for x in (-gap, gap):
            gate(x, y, z)
    elif case == "gate_offset":
        length = 34
        for i, x in enumerate((-9, 0, 9)):
            gate(
                x,
                side * (-1) ** i * sample(1.65, 2.6),
                (3 if i == 1 else 2) + sample(-0.25, 0.25),
            )
    elif case == "bamboo":
        length = 40
        grove([-13, -6.5, 0, 6.5, 13])
    elif case == "container_portal":
        length, half, limit = 24, 6.1, 6.5
        start_y, end_y = side * sample(1, 2), -side * sample(1, 2)
        x = sample(-1.25, 1.25)
        for row in range(3):
            for col in range(-2, 3):
                if (row, col) != (1, 0):
                    block(
                        "cargo",
                        x,
                        col * 2.44,
                        6.06,
                        2.44,
                        row * 2.59,
                        (row + 1) * 2.59,
                        "container",
                    )
    elif case == "gate_forest":
        length = 42
        gate(-14, -side * sample(1.7, 2.5), sample(2, 3))
        grove([-7, 0, 7])
        gate(14, -side * sample(1.7, 2.5), sample(2, 3))
    elif case == "mission":
        length = 52
        gate(-19, side * sample(1.8, 2.6), sample(2, 3))
        target(-12, sample(-0.7, 0.7), 0, land=True)
        high_low(0)
        target(11, sample(-0.7, 0.7), 2.5)
        gate(18, -side * sample(1.8, 2.6), sample(2, 3))
        target(26, sample(-0.7, 0.7), 0, land=True)

    if not goals:
        target(length / 2, end_y, altitude)
    # P0 end clearance. Only open courses can widen without bypassing a gate,
    # bamboo row or full-width barrier. Keep the original obstacle geometry.
    end_clearance = 12
    outer_half = 15 if case in {"straight", "wall"} else half
    for sign in (-1, 1):
        block(
            "boundary",
            0,
            sign * (outer_half + 0.25),
            length + 2 * end_clearance + 1,
            0.5,
            0,
            limit + 0.5,
        )
        block(
            "boundary",
            sign * (length / 2 + end_clearance + 0.25),
            0,
            0.5,
            outer_half * 2,
            0,
            limit + 0.5,
        )

    return Problem(
        format="aeroswarm.problem",
        version=1,
        title=title,
        description=description,
        start=(-length / 2, start_y, altitude),
        ceiling=limit,
        obstacles=obstacles,
        waypoints=goals,
    )
