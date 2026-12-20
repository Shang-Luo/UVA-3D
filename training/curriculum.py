"""Seeded, finite missions for the eight curriculum stages.

Only the simulator consumes scene geometry. Each controller receives its own
current beacon via Engine.control_state, including in simultaneous crossings.
"""

from math import cos, degrees, pi, sin

import numpy as np

from backend.engine import Engine
from backend.mission import Mission
from backend.model import Aircraft, Obstacle, Scene, Waypoint

STAGES = ("empty", "pillar", "gate", "forest", "scripted", "swarm2", "swarm4", "swarm8")


def make_engine(stage: str, seed: int, scene: Scene | None = None) -> Engine:
    if scene is not None:
        if stage != "empty" or len(scene.drones) != 1 or not scene.waypoints:
            raise ValueError("自定义场景要求单架无人机、有航点，且不叠加课程场景")
        cfg = scene.model_copy(deep=True)
        cfg.algorithm, cfg.loop = "custom", False
        cfg.drones[0].yaw = 0.0
        engine = Engine(cfg)
        if engine.contact or engine.blocked or engine.finished:
            raise ValueError(
                engine.ceiling_issue or "自定义任务初始状态碰撞、受阻或已结束"
            )
        return engine

    cfg, goals = course(stage, seed)
    engine = Engine(cfg)
    cfg.waypoints = [goals[0]]
    engine.missions = [Mission([goal], False, cfg.ceiling.limit) for goal in goals]
    engine.update_missions()
    return engine


def course(stage: str, seed: int) -> tuple[Scene, list[Waypoint]]:
    """Generate a layout without creating a simulator or sampling any sensors."""
    if stage not in STAGES:
        raise ValueError(f"未知课程 {stage!r}")
    rng = np.random.default_rng(seed)
    heading = rng.uniform(-pi, pi)
    height = rng.uniform(2.0, 4.0)

    # Local x is along the start-to-goal line, y is transverse. Rotate the
    # entire course, leaving each IMU at the known initial yaw of zero.
    def xy(x, y, angle=heading):
        return x * cos(angle) - y * sin(angle), x * sin(angle) + y * cos(angle)

    obstacles = []

    def obstacle(x, y, width, depth, h, kind="column"):
        east, north = xy(x, y)
        yaw = degrees(heading) if kind == "box" else 0.0
        obstacles.append(
            Obstacle(
                id=f"OBS-{len(obstacles) + 1:02}",
                kind=kind,
                x=east,
                y=north,
                w=width,
                d=depth,
                h=h,
                rotation=(0, 0, yaw),
            )
        )

    length = rng.uniform(11, 17)
    if stage == "empty":
        length = rng.uniform(4, 14)
    elif stage == "pillar":
        diameter = rng.uniform(1.3, 2.2)
        obstacle(rng.uniform(-1, 1), rng.uniform(-0.45, 0.45), diameter, diameter, 6)
    elif stage == "gate":
        # A 2.4–3.4 m opening offset from the shortest path.
        gap = rng.uniform(2.4, 3.4)
        offset = rng.choice([-1, 1]) * rng.uniform(1.4, 2.8)
        for side in (-1, 1):
            obstacle(0, offset + side * (gap / 2 + 3.5), 1, 7, 6, "box")
    elif stage == "forest":
        length = rng.uniform(22, 26)
        # Stagger the rows while retaining >2 m between adjacent trunks.
        for row in range(4):
            for col in range(-2, 3):
                diameter = rng.uniform(0.6, 1.0)
                obstacle(
                    (row - 1.5) * 4 + rng.uniform(-0.4, 0.4),
                    (col + 0.5 * (row % 2)) * 3.6 + rng.uniform(-0.25, 0.25),
                    diameter,
                    diameter,
                    rng.uniform(5, 8),
                )

    count = (
        int(stage[5:])
        if stage.startswith("swarm")
        else (2 if stage == "scripted" else 1)
    )
    drones, goals = [], []
    for i in range(count):
        angle = heading + 2 * pi * i / count
        if i and stage == "scripted":
            # Lateral crossing or head-on encounter with a straight-flying peer.
            angle = heading + rng.choice([-pi / 2, pi / 2, pi])
        # In crossing stages all straight routes meet at the same altitude.
        rise = rng.uniform(-0.6, 0.6) if count > 1 else rng.uniform(1.5, 5) - height
        start_z = height - rise if count > 1 else height
        start = (*xy(-length / 2, 0, angle), start_z)
        end = (*xy(length / 2, 0, angle), height + rise)
        drones.append(Aircraft(id=f"UAV-{i + 1:02}", start=start, yaw=0.0))
        goals.append(Waypoint(kind="transit", position=end, radius=0.4))

    # A Scene normally repeats one route for all receivers. Install independent
    # routes before the first mission update. Keep drone 1's goal for spectators.
    cfg = Scene(
        terrain="grid",
        drones=drones,
        obstacles=obstacles,
        waypoints=[],
        algorithm="custom",
        loop=False,
    )
    return cfg, goals
