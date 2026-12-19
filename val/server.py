"""On-demand validation. Only operator-installed Python can run on the host."""

import asyncio
import json
import logging
import re
import sys
from contextlib import asynccontextmanager, suppress
from hashlib import sha256
from pathlib import Path
from time import monotonic
from urllib.parse import urlsplit
from uuid import uuid4

from fastapi import FastAPI, HTTPException, WebSocket, WebSocketDisconnect
from fastapi.responses import FileResponse, RedirectResponse
from fastapi.staticfiles import StaticFiles
from pydantic import ValidationError

from .catalog import (
    EXTRA,
    HERE,
    MAX_SEED,
    PRESETS,
    RANDOM,
    Request,
    plan,
    preview,
)
from .flight import Flight
from .weights import install

LOG = logging.getLogger("uvicorn.error")


def store(path, data):
    tmp = path.with_suffix(".tmp")
    tmp.write_text(
        json.dumps(data, ensure_ascii=False, allow_nan=False, separators=(",", ":")),
        encoding="utf-8",
    )
    tmp.replace(path)


def check_reply(response):
    if not isinstance(response, dict):
        raise TypeError("算法返回了无效数据")
    if "error" in response:
        raise ValueError(str(response["error"])[-560:])
    return response


@asynccontextmanager
async def native(path):
    # This process isolates module state and timeouts, not the user's machine.
    # Never pass a path or source supplied by an HTTP/WS client to this function.
    proc = await asyncio.create_subprocess_exec(
        sys.executable,
        "-B",
        "-u",
        "-m",
        "val.worker",
        str(path),
        cwd=HERE.parent,
        stdin=asyncio.subprocess.PIPE,
        stdout=asyncio.subprocess.PIPE,
    )

    async def read(timeout):
        line = await asyncio.wait_for(proc.stdout.readline(), timeout)
        if not line:
            raise ValueError("算法进程意外退出，请检查终端日志")
        return check_reply(json.loads(line))

    async def step(state):
        proc.stdin.write(
            (json.dumps(state, allow_nan=False, separators=(",", ":")) + "\n").encode()
        )
        await proc.stdin.drain()
        return (await read(2.5)).get("commands")

    try:
        if not (await read(30)).get("ready"):
            raise ValueError("算法启动失败")
        yield step
    finally:
        if proc.returncode is None:
            with suppress(ProcessLookupError):
                proc.kill()
        await proc.wait()


@asynccontextmanager
async def controller(ws, path, network, incoming):
    if network is not None:
        yield None
    elif path is not None:
        async with native(path) as step:
            yield step
    else:

        async def exchange(kind, timeout, **data):
            await ws.send_json({"type": kind, **data})
            return check_reply(await asyncio.wait_for(incoming.get(), timeout))

        async def callback(state):
            return (await exchange("step", 10, state=state)).get("commands")

        if not (await exchange("init", 60)).get("ready"):
            raise ValueError("浏览器 Python 启动失败")
        yield callback


async def evaluate(ws, request, library, runs, incoming):
    if re.fullmatch(r"browser-[a-f0-9]{64}", request.algorithm):
        if not request.browser_name.lower().endswith(".py"):
            raise ValueError("请选择 .py 文件")
        meta = {
            "name": request.browser_name,
            "kind": "browser",
            "id": request.algorithm,
            "sha256": request.algorithm[8:],
        }
        path = network = None
    else:
        meta, path, network = await asyncio.to_thread(
            library.resolve, request.algorithm
        )
    jobs = plan(request, meta)
    run_id = uuid4().hex
    target = runs / run_id
    target.mkdir(parents=True, exist_ok=False)
    manifest = {
        "id": run_id,
        "algorithm": meta,
        "config": request.model_dump(exclude={"scene", "browser_name"}),
        "total": len(jobs),
        "rows": [],
    }
    store(target / "report.json", manifest)
    await ws.send_json({"type": "started", "id": run_id, "total": len(jobs)})
    for index, job in enumerate(jobs):
        key, _, seed = job
        if (
            path
            and not network
            and sha256(path.read_bytes()).hexdigest() != meta["sha256"]
        ):
            raise ValueError("算法内容发生变化，请重新选择")
        current = {"case": key, "seed": seed, "done": index, "total": len(jobs)}
        await ws.send_json(dict(type="progress", time=0, **current))
        flight = await asyncio.to_thread(Flight, job, request, meta, network)
        updated = monotonic()
        async with controller(ws, path, network, incoming) as step:
            while True:
                commands = (
                    await step(flight.state) if step and flight.valid[0] else None
                )
                if await asyncio.to_thread(flight.advance, commands):
                    break
                if monotonic() - updated >= 0.18:
                    updated = monotonic()
                    await ws.send_json(
                        dict(type="progress", time=flight.time, **current)
                    )
        trace = flight.result()
        row = dict(**trace["stats"], run=run_id, index=index)
        await asyncio.to_thread(store, target / f"{index}.json", trace)
        manifest["rows"].append(row)
        await asyncio.to_thread(store, target / "report.json", manifest)
        await ws.send_json({"type": "result", "row": row})
    await ws.send_json({"type": "complete"})


async def session(ws, library, runs):
    first = await asyncio.wait_for(ws.receive_text(), 20)
    if len(first) > 262144:
        raise ValueError("验证配置过大")
    req = Request.model_validate_json(first)
    incoming = asyncio.Queue(maxsize=1)

    async def listen():
        while True:
            data = await ws.receive_text()
            if len(data) > 16384:
                raise ValueError("算法返回值过大")
            msg = check_reply(json.loads(data))
            if msg.get("type") == "stop":
                return
            if not req.algorithm.startswith("browser-") or incoming.full():
                raise ValueError("未知验证操作")
            incoming.put_nowait(msg)

    listener = asyncio.create_task(listen())
    runner = asyncio.create_task(evaluate(ws, req, library, runs, incoming))
    try:
        done, _ = await asyncio.wait(
            [runner, listener], return_when=asyncio.FIRST_COMPLETED
        )
        if runner in done:
            await runner
        else:
            await listener
            await ws.send_json({"type": "stopped"})
    finally:
        for task in [listener, runner]:
            task.cancel()
        await asyncio.gather(listener, runner, return_exceptions=True)


def serve(folder=HERE / "algorithms", runs=HERE / "runs", home=None):
    from backend.main import app as simulator
    from backend.main import stream as view_stream

    app = FastAPI(
        title="AeroSwarm · 验证", docs_url=None, redoc_url=None, openapi_url=None
    )
    register(app, folder, runs)
    app.websocket("/ws/view")(view_stream)
    app.mount("/", home or simulator)
    return app


def register(app, folder=HERE / "algorithms", runs=HERE / "runs"):
    """Use one model library for the simulator and test mode on either entry point."""
    folder = Path(folder).resolve()
    runs = Path(runs).resolve()
    gate = asyncio.Lock()
    library = app.state.models = install(app, folder)

    @app.get("/val")
    def redirect():
        return RedirectResponse("/val/")

    @app.get("/val/api/catalog")
    def catalog():
        return {
            "algorithms": library.catalog(),
            "random": RANDOM,
            "presets": PRESETS,
            "extra": EXTRA,
        }

    @app.get("/val/api/preview/{case}")
    def layout(case: str, seed: int = 9000000):
        if seed < 0 or seed > MAX_SEED:
            raise HTTPException(400)
        cfg = preview(case, seed)
        if cfg is None:
            raise HTTPException(404)
        return cfg

    @app.get("/val/api/example")
    def sample():
        return FileResponse(HERE / "example.py", filename="example.py")

    @app.get("/val/api/run/{run_id}/{name}")
    def replay(run_id: str, name: str):
        if not re.fullmatch("[0-9a-f]{32}", run_id) or not re.fullmatch(
            r"(report|[0-9]{1,4})\.json", name
        ):
            raise HTTPException(404)
        path = runs / run_id / name
        if not path.is_file() or path.resolve() != path:
            raise HTTPException(404)
        return FileResponse(path, headers={"Cache-Control": "no-store"})

    @app.websocket("/val/ws")
    async def stream(ws: WebSocket):
        origin = ws.headers.get("origin")
        if origin and urlsplit(origin).netloc != ws.headers.get("host"):
            await ws.close(code=1008)
            return
        await ws.accept()
        try:
            if gate.locked():
                raise ValueError("还有一批验证正在运行，请稍后再试")
            async with gate:
                await session(ws, library, runs)
        except WebSocketDisconnect:
            return
        except ValidationError as exc:
            err = exc.errors(include_input=False)[0]
            await ws.send_json(
                {
                    "type": "error",
                    "message": f"验证配置无效 · {err['loc']} · {err['msg']}",
                }
            )
        except TimeoutError:
            await ws.send_json(
                {"type": "error", "message": "初始化或单步计算超时，请检查算法是否阻塞"}
            )
        except (ValueError, RuntimeError, OSError, KeyError, TypeError) as exc:
            await ws.send_json({"type": "error", "message": str(exc)[-560:]})
        except Exception:
            LOG.exception("Validation failed")
            await ws.send_json(
                {"type": "error", "message": "验证失败，请检查服务器日志"}
            )
        with suppress(RuntimeError, WebSocketDisconnect):
            await ws.close()

    app.mount("/val", StaticFiles(directory=HERE / "web", html=True))
