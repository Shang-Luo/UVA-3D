"""Discover operator-installed controllers. Never import a .py file during discovery."""

from functools import lru_cache
from hashlib import sha256

from pydantic import Field

from backend.engine import MAX_ACCEL
from backend.model import Model
from training.adapter import VELOCITY_SPACE, ActionSpaceError, uses_acceleration

from . import ROOT
from .problems import CASES, Problem, builtin

EXAMPLE = ROOT / "examples" / "example.py"
MODEL_INSTALL_HINT = (
    "模型需要 PyTorch 2.6 或更高版本。请在启动服务的 Python 环境中，"
    "从项目根目录运行 python -m pip install -r requirements.txt，然后重启服务。"
)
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
    resume: str | None = Field(default=None, pattern=r"^[0-9a-f]{32}$")
    problem: Problem | None = None

    def for_policy(self, network):
        """Resolve legacy defaults and record the settings actually used."""
        if getattr(network, "acceleration", False):
            return self.model_copy(update={"safety": False, "rate_limit": False})
        if getattr(network, "velocity40", False) and self.rate_limit is None:
            return self.model_copy(update={"rate_limit": False})
        if self.rate_limit is None:
            return self.model_copy(update={"rate_limit": network is not None})
        return self


def checkpoint_metadata(data):
    kind = data["kind"]
    if kind not in {"teacher", "student", "no_gru"}:
        raise ValueError("模型格式不兼容")
    settings = data.get("args", {})
    stage = data.get("stage")
    if stage is not None and (not isinstance(stage, str) or len(stage) > 64):
        raise ValueError("训练阶段无效")
    info = {"model": kind, "steps": int(data.get("steps", 0)), "stage": stage}
    if uses_acceleration(data):
        info.update(action_space=data["action_space"], max_accel=MAX_ACCEL)
    elif data.get("action_space") == VELOCITY_SPACE:
        info.update(action_space=VELOCITY_SPACE)
    elif settings.get("experiment_d") is True:
        info["experiment_d"] = True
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
        except ActionSpaceError as exc:
            info["error"] = str(exc)
        except Exception:  # noqa: BLE001 - one broken optional checkpoint must not hide the others
            info["error"] = "请使用本项目训练保存的完整速度或加速度检查点"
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
    paths.append(EXAMPLE)
    items = {}
    for path in paths:
        st = path.stat()
        meta = identify(path, st.st_mtime_ns, st.st_size).copy()
        if path == EXAMPLE:
            meta.update(example=True, id="example")
        items[meta["id"]] = (meta, path)
    return items


def plan(request):
    """A file is a single frozen test point. Only builtins participate in all."""
    scope = request.scope
    if request.problem is not None:
        if scope != request.problem.key:
            raise ValueError("导入题目与验证编号不一致")
        return [(scope, request.seed)]
    if scope != "all" and scope not in CASES:
        raise ValueError("未知题目")
    return [
        (key, request.seed + i)
        for key in (CASES if scope == "all" else [scope])
        for i in range(request.count)
    ]


def preview(case, seed):
    return builtin(case, seed).scene() if case in CASES else None
