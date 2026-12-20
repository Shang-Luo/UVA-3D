"""Ten ordered, single-aircraft tasks from the AeroSwarm v1 problem bank."""

from backend.engine import Engine
from backend.model import Scene

from .problems import CASES, builtin

STAGES = tuple(CASES)


def make_engine(stage: str, seed: int, scene: Scene | None = None) -> Engine:
    """Only the simulator has access to the map and future waypoints."""
    if stage not in CASES:
        raise ValueError(f"未知课程 {stage!r}")
    if scene is None:
        cfg = builtin(stage, int(seed)).scene()
    else:
        if stage != STAGES[0] or len(scene.drones) != 1 or not scene.waypoints:
            raise ValueError("自定义场景要求单架无人机、有航点，且不叠加课程场景")
        cfg = scene.model_copy(deep=True)
        cfg.algorithm, cfg.loop = "custom", False
        cfg.drones[0].yaw = 0.0
    engine = Engine(cfg)
    if engine.contact or engine.blocked or engine.finished:
        raise ValueError(engine.ceiling_issue or "任务初始状态碰撞、受阻或已结束")
    return engine
