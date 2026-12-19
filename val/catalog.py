"""Discover operator-installed controllers. Never import a .py file during discovery."""

from functools import lru_cache
from hashlib import sha256
from pathlib import Path

from pydantic import Field

from backend.model import Aircraft, Model, Scene, demo
from training.curriculum import course

HERE = Path(__file__).resolve().parent
MODEL_INSTALL_HINT = (
    "模型需要 PyTorch 2.6 或更高版本。请在启动服务的 Python 环境中，"
    "从项目根目录运行 python -m pip install -r requirements.txt，然后重启服务。"
)
RANDOM = {
    "empty": "空场",
    "pillar": "单柱",
    "gate": "窄门",
    "forest": "竹林",
    "scripted": "来机交汇",
}
PRESETS = {
    "canyon": "峡谷试验场",
    "yard": "物流园区",
    "slalom": "错列墙避障",
    "beacon": "单机信标导航",
    "vertical": "高低穿越",
    "challenge": "极限障碍长廊",
    "grid": "空白网格",
}
EXTRA = {"speed": "直线测速 · 12 m", "editor": "自定义地图"}
MAX_SEED = 2**31 - 1


class Request(Model):
    algorithm: str = Field(max_length=96)
    browser_name: str = Field(default="", max_length=180)
    scope: str = Field(max_length=32)
    safety: bool = True
    # For legacy clients, keep the original PT and Python controller defaults.
    rate_limit: bool | None = Field(default=None, strict=True)
    count: int = Field(default=20, ge=1, le=100)
    seed: int = Field(default=9000000, ge=0, le=MAX_SEED - 100)
    seconds: int = Field(default=60, ge=1, le=300)
    parallel: int = Field(default=1, ge=1, le=8, strict=True)
    scene: Scene | None = None


def checkpoint_metadata(data):
    kind = data["kind"]
    if kind not in {"teacher", "student", "no_gru"}:
        raise ValueError("模型格式不兼容")
    settings = data.get("args", {})
    stage = data.get("stage")
    if stage is not None and (not isinstance(stage, str) or len(stage) > 64):
        raise ValueError("训练阶段无效")
    n = int(settings.get("eval_episodes", 0))
    start = int(settings.get("eval_seed", 2100000))
    info = {"model": kind, "steps": int(data.get("steps", 0)), "stage": stage}
    if settings.get("experiment_d") is True:
        info["experiment_d"] = True
    if stage in RANDOM and 0 < n <= 100 and 0 <= start <= MAX_SEED - n:
        info["validation"] = {
            "stage": stage,
            "label": RANDOM[stage] + "验证集",
            "count": n,
            "seed": start,
        }
    return info


@lru_cache(maxsize=32)
def identify(path, mtime, size):
    digest = sha256(path.read_bytes()).hexdigest()
    kind = path.suffix[1:]
    info = {
        "id": sha256((path.name + digest).encode()).hexdigest(),
        "name": path.name,
        "kind": kind,
        "sha256": digest,
    }
    if kind == "pt":
        try:
            import torch

            data = torch.load(path, map_location="cpu", weights_only=True)
            info.update(checkpoint_metadata(data))
        except ImportError:
            info["error"] = MODEL_INSTALL_HINT
        except Exception:  # noqa: BLE001 - one broken optional checkpoint must not hide the others
            info["error"] = "请使用 train 分支生成的兼容检查点"
    return info


def controllers(folder):
    paths = []
    if folder.is_file() and folder.suffix in {".py", ".pt"}:
        paths = [folder]
    elif folder.is_dir():
        paths = sorted(
            p
            for p in folder.iterdir()
            if p.suffix in {".py", ".pt"}
            and not p.name.startswith(("_", "."))
            and p.is_file()
            and not p.is_symlink()
        )
    paths.append(HERE / "example.py")
    items = {}
    for path in paths:
        st = path.stat()
        meta = identify(path, st.st_mtime_ns, st.st_size).copy()
        if path == HERE / "example.py":
            meta.update(example=True, id="example")
        items[meta["id"]] = (meta, path)
    return items


def plan(request, meta):
    """Return (UI identifier, simulator course, seed) in reproducible order."""
    cases = list(RANDOM)
    if "validation" in meta:
        cases.append("validation")
    cases.extend(PRESETS)
    scope = request.scope
    if scope not in [*cases, *EXTRA, "all"]:
        raise ValueError("未知场景")
    if (request.scene is not None) != (scope == "editor"):
        raise ValueError("自定义验证需要提供地图")
    if scope != "all":
        cases = [scope]
    jobs = []
    for key in cases:
        if key == "validation":
            v = meta["validation"]
            jobs.extend((key, v["stage"], v["seed"] + i) for i in range(v["count"]))
        elif key in RANDOM:
            jobs.extend((key, key, request.seed + i) for i in range(request.count))
        else:
            jobs.append((key, key, request.seed))
    return jobs


def fixed_scene(case, custom=None):
    if case in PRESETS:
        cfg = demo(case)
    elif case == "speed":
        cfg = Scene(
            terrain="grid",
            drones=[Aircraft(id="UAV-01", start=(0, 0, 3))],
            obstacles=[],
            waypoints=[(12, 0, 3)],
            loop=False,
        )
    elif case == "editor" and custom:
        cfg = custom.model_copy(deep=True)
        if len(cfg.drones) != 1 or not cfg.waypoints:
            raise ValueError("请选择单架无人机且有航点的地图")
    else:
        return None
    cfg.loop, cfg.algorithm, cfg.drones[0].yaw = False, "custom", 0.0
    return cfg


def preview(case, seed):
    if case in RANDOM:
        cfg, goals = course(case, seed)
        cfg.waypoints = [goals[0]]
        return cfg
    return fixed_scene(case)
