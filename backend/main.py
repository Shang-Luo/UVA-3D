"""FastAPI transport. A WebSocket owns one independent simulation."""

import json
from pathlib import Path
from typing import Literal

from fastapi import APIRouter, FastAPI, HTTPException, WebSocket, WebSocketDisconnect
from fastapi import Request as HttpRequest
from fastapi.responses import FileResponse, Response
from fastapi.staticfiles import StaticFiles
from pydantic import Field, ValidationError

from . import ALGORITHMS, ROOT, RUNS
from .checkpoints import install as install_checkpoints
from .engine import CONTROL_TICKS, Command, Engine
from .model import Identity, Model, Scene, Terrain, demo
from .package import bundle
from .route_check import RouteRequest, check_route
from .testing import register as register_testing

router = APIRouter()


@router.get("/api/demo/{name}")
def get_demo(
    name: Terrain, original: bool = False, layout: Literal["2", "3", "4"] | None = None
):
    # Retired factory layouts are only used to recognise unmodified local saves.
    if not original and layout is None and name in {"canyon", "grid", "yard"}:
        raise HTTPException(404, "旧版场景已从预设移除")
    return demo(name, original=original, previous=layout == "2", fleet=layout == "3")


@router.post("/api/route/check")
def validate_route(request: RouteRequest):
    return check_route(request)


@router.get("/api/example")
def example(name: Literal["patrol", "waypoint", "example"] = "patrol"):
    filename = f"{name}.py"
    return FileResponse(ROOT / "examples" / filename, filename=filename)


@router.get("/api/download")
def download():
    return Response(
        bundle(),
        media_type="application/zip",
        headers={"Content-Disposition": "attachment; filename=AeroSwarm.zip"},
    )


class Request(Model):
    scene: Scene | None = None
    checkpoint: str | None = Field(default=None, pattern=r"^(pt-)?[0-9a-f]{64}$")
    safety: bool = True
    steps: int = Field(default=0, ge=0, le=40)
    inspect: str = Field(default="", max_length=20)
    selected: str = Field(default="", max_length=24)
    commands: dict[Identity, Command] | None = Field(default=None, max_length=24)


def handle(engine, raw, view=False, library=None):
    req = Request.model_validate_json(raw)
    if req.checkpoint is not None:
        if (
            not view
            or library is None
            or not req.scene
            or req.scene.algorithm != "custom"
        ):
            raise ValueError("请在仿真页面重新应用模型")
        from .live import LivePilot

        _, _, network = library.resolve(req.checkpoint)
        if network is None:
            raise ValueError("请选择有效的 .pt 模型")
        engine = Engine(req.scene)
        engine.pilot = LivePilot(req.scene, network, req.safety)
        engine.ceiling_collision = engine.pilot.velocity40
    elif req.scene is not None:
        engine = Engine(req.scene)
    if req.commands is not None:
        if engine.pilot is not None:
            raise ValueError("模型控制期间不能混用脚本指令")
        engine.control(req.commands)
    for _ in range(req.steps):
        if (
            engine.pilot
            and engine.tick % CONTROL_TICKS == 0
            and not (engine.contact or engine.finished or engine.blocked)
        ):
            engine.pilot.control(engine)
        direct = None
        if engine.need_control:
            direct = engine.pilot.direct_command if engine.pilot else None
            if direct is None:
                break
        if not engine.advance(acceleration=direct) or engine.finished or engine.blocked:
            break
    if engine.cfg.algorithm == "custom" and not view:
        result = engine.controller_frame()
    else:
        result = engine.snapshot(req.inspect, req.selected)
    if req.scene:
        result["loaded"] = True
    return engine, json.dumps(result, separators=(",", ":"), allow_nan=False)


@router.websocket("/ws")
@router.websocket("/ws/view")
async def stream(ws: WebSocket):
    import asyncio

    await ws.accept()
    view = ws.scope["route"].path == "/ws/view"
    library = getattr(ws.app.state, "models", None) if view else None
    engine = Engine(demo("slalom"))
    try:
        while True:
            raw = await ws.receive_text()
            try:
                if len(raw) > 262144:
                    raise ValueError("配置文件过大")
                engine, response = await asyncio.to_thread(
                    handle, engine, raw, view, library
                )
                await ws.send_text(response)
            except ValidationError as exc:
                err = exc.errors(include_input=False)[0]
                await ws.send_json(
                    {"error": f"{'.'.join(map(str, err['loc']))} · {err['msg']}"}
                )
            except ValueError as exc:
                await ws.send_json({"error": str(exc)})
    except WebSocketDisconnect:
        pass


@router.get("/algorithm.js")
def worker(request: HttpRequest):
    # The worker can load the bundled runtime, but not the editor's scene
    # routes, download endpoint, WebSockets or additional workers.
    runtime = str(request.base_url).rstrip("/") + "/python/"
    policy = (
        "default-src 'none'; worker-src 'none'; "
        f"script-src 'wasm-unsafe-eval' {runtime}; connect-src {runtime}"
    )
    return FileResponse(
        ROOT / "public" / "algorithm.js",
        media_type="text/javascript",
        headers={"Content-Security-Policy": policy, "Cache-Control": "no-store"},
    )


class ClientFiles(StaticFiles):
    def file_response(self, full_path, stat_result, scope, status_code=200):
        # The entry references build-specific filenames. Even identical mtimes
        # and sizes across upgrades must not validate an obsolete HTML page.
        if Path(full_path).name == "index.html":
            return FileResponse(
                full_path,
                stat_result=stat_result,
                status_code=status_code,
                headers={"Cache-Control": "no-store"},
            )
        return super().file_response(full_path, stat_result, scope, status_code)


def create_app(folder=ALGORITHMS, runs=RUNS):
    """One app, model library and frontend for simulation and validation."""
    app = FastAPI(title="AeroSwarm")
    app.include_router(router)
    app.state.models = install_checkpoints(app, folder)
    register_testing(app, app.state.models, runs)
    if (ROOT / "dist").exists():
        app.mount("/", ClientFiles(directory=ROOT / "dist", html=True), name="client")
    return app


app = create_app()
