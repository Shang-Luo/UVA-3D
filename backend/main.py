"""FastAPI transport. A WebSocket owns one independent simulation."""

import json
from pathlib import Path
from typing import Literal

from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi import Request as HttpRequest
from fastapi.responses import FileResponse, Response
from fastapi.staticfiles import StaticFiles
from pydantic import Field, ValidationError

from .engine import Command, Engine
from .model import Identity, Model, Scene, Terrain, demo
from .package import bundle
from .route_check import RouteRequest, check_route

ROOT = Path(__file__).resolve().parents[1]
app = FastAPI(title="AeroSwarm")


@app.get("/api/demo/{name}")
def get_demo(
    name: Terrain, original: bool = False, layout: Literal["2", "3", "4"] = "4"
):
    return demo(name, original=original, previous=layout == "2", fleet=layout == "3")


@app.post("/api/route/check")
def validate_route(request: RouteRequest):
    return check_route(request)


@app.get("/api/example")
def example(name: Literal["patrol", "waypoint"] = "patrol"):
    filename = f"{name}.py"
    return FileResponse(ROOT / "examples" / filename, filename=filename)


@app.get("/api/download")
def download():
    return Response(
        bundle(),
        media_type="application/zip",
        headers={"Content-Disposition": "attachment; filename=AeroSwarm.zip"},
    )


class Request(Model):
    scene: Scene | None = None
    steps: int = Field(default=0, ge=0, le=40)
    inspect: str = Field(default="", max_length=20)
    selected: str = Field(default="", max_length=24)
    commands: dict[Identity, Command] | None = Field(default=None, max_length=24)


def handle(engine, raw, view=False):
    req = Request.model_validate_json(raw)
    if req.scene is not None:
        engine = Engine(req.scene)
    if req.commands is not None:
        engine.control(req.commands)
    for _ in range(req.steps):
        if engine.need_control:
            break
        if not engine.advance() or engine.finished or engine.blocked:
            break
    if engine.cfg.algorithm == "custom" and not view:
        result = engine.controller_frame()
    else:
        result = engine.snapshot(req.inspect, req.selected)
    if req.scene:
        result["loaded"] = True
    return engine, json.dumps(result, separators=(",", ":"), allow_nan=False)


@app.websocket("/ws")
@app.websocket("/ws/view")
async def stream(ws: WebSocket):
    import asyncio

    await ws.accept()
    view = ws.scope["route"].path == "/ws/view"
    engine = Engine(demo())
    try:
        while True:
            raw = await ws.receive_text()
            try:
                if len(raw) > 262144:
                    raise ValueError("配置文件过大")
                engine, response = await asyncio.to_thread(handle, engine, raw, view)
                await ws.send_text(response)
            except ValidationError as exc:
                err = exc.errors(include_input=False)[0]
                await ws.send_json(
                    dict(error=f"{'.'.join(map(str, err['loc']))} · {err['msg']}")
                )
            except ValueError as exc:
                await ws.send_json(dict(error=str(exc)))
    except WebSocketDisconnect:
        pass


@app.get("/algorithm.js")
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


if (ROOT / "dist").exists():
    app.mount("/", StaticFiles(directory=ROOT / "dist", html=True), name="client")
