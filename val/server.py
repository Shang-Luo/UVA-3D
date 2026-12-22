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

from fastapi import HTTPException, WebSocket, WebSocketDisconnect
from fastapi.responses import FileResponse, JSONResponse, RedirectResponse
from pydantic import ValidationError

from .catalog import HERE, MAX_SEED, Request, plan, preview
from .parallel import policy_bytes, simulator
from .problems import CASES, Problem
from .reports import read_report, recover, save_report, store
from .weights import install

LOG = logging.getLogger("uvicorn.error")


async def write_result(write, *args):
    # Cancelling to_thread does not stop an in-flight filesystem operation.
    # Drain it before releasing the run lock so a resume cannot race it.
    task = asyncio.create_task(asyncio.to_thread(write, *args))
    try:
        return await asyncio.shield(task)
    except asyncio.CancelledError:
        await task
        raise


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
async def controller(send, path, network, incoming, slot):
    if network is not None:
        yield None
    elif path is not None:
        async with native(path) as step:
            yield step
    else:

        async def exchange(kind, timeout, **data):
            await send({"type": kind, "slot": slot, **data})
            return check_reply(await asyncio.wait_for(incoming.get(), timeout))

        async def callback(state):
            return (await exchange("step", 10, state=state)).get("commands")

        if not (await exchange("init", 60)).get("ready"):
            raise ValueError("浏览器 Python 启动失败")
        yield callback


async def evaluate(send, request, library, runs, incoming):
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
    request = request.for_policy(network)
    jobs = plan(request)
    run_id = request.resume or uuid4().hex
    target = runs / run_id
    manifest = {
        "id": run_id,
        "algorithm": meta,
        "config": request.model_dump(exclude={"problem", "browser_name", "resume"}),
        "total": len(jobs),
        "rows": [],
    }
    if request.resume:
        manifest["rows"] = await asyncio.to_thread(recover, target, manifest, jobs)
    else:
        target.mkdir(parents=True, exist_ok=False)
    published = await write_result(save_report, target, manifest)
    total = len(jobs)
    restored = {row["index"] for row in manifest["rows"]}
    completed = len(restored)
    width = min(request.parallel, total - completed)
    await send(
        {
            "type": "started",
            "id": run_id,
            "total": total,
            "parallel": width,
            "rows": list(manifest["rows"]),
        }
    )
    pending = ((i, job) for i, job in enumerate(jobs) if i not in restored)
    active = {}
    report_lock = asyncio.Lock()
    weights = await asyncio.to_thread(policy_bytes, network) if width > 1 else None

    async def progress(current, snapshot=None):
        await send(
            {
                "type": "progress",
                **current,
                "done": completed,
                "total": total,
                "active": list(active.values()),
                **({"snapshot": snapshot} if snapshot is not None else {}),
            }
        )

    async def worker(slot):
        nonlocal completed, published
        async with simulator(request, meta, network, weights, width) as tick:
            for index, job in pending:
                key, seed = job
                if (
                    path
                    and not network
                    and sha256(path.read_bytes()).hexdigest() != meta["sha256"]
                ):
                    raise ValueError("算法内容发生变化，请重新选择")
                current = {"index": index, "case": key, "seed": seed, "time": 0}
                active[slot] = current
                await progress(current)
                state, _, _, _ = await tick(job=job)
                updated = monotonic()
                async with controller(
                    send, path, network, incoming[slot], slot
                ) as step:
                    while True:
                        commands = (
                            await step(state) if step and state is not None else None
                        )
                        state, elapsed, trace, snapshot = await tick(commands=commands)
                        if trace is not None:
                            break
                        if snapshot is not None or (
                            network is None and monotonic() - updated >= 0.18
                        ):
                            updated = monotonic()
                            current["time"] = elapsed
                            await progress(current, snapshot)
                row = {**trace["stats"], "run": run_id, "index": index}
                await write_result(store, target / f"{index}.json", trace)
                del trace
                # Completion order can differ from the plan. Persist the original
                # index in each replay and serialize updates to the shared report.
                async with report_lock:
                    manifest["rows"].append(row)
                    manifest["rows"].sort(key=lambda item: item["index"])
                    published = await write_result(save_report, target, manifest)
                    del active[slot]
                    completed += 1
                    await send(
                        {"type": "result", "row": row, "slot": slot, "done": completed}
                    )

    tasks = [asyncio.create_task(worker(i)) for i in range(width)]
    try:
        await asyncio.gather(*tasks)
    finally:
        for task in tasks:
            task.cancel()
        await asyncio.gather(*tasks, return_exceptions=True)
    message = {"type": "complete"}
    if not published:
        message["warning"] = (
            "验证已完成。报告文件被占用，完整结果已保存至同目录的 report.pending.json。"
        )
    await send(message)


async def session(ws, library, runs):
    first = await asyncio.wait_for(ws.receive_text(), 20)
    if len(first) > 262144:
        raise ValueError("验证配置过大")
    req = Request.model_validate_json(first)
    incoming = [asyncio.Queue(maxsize=1) for _ in range(req.parallel)]
    write_lock = asyncio.Lock()

    async def send(message):
        async with write_lock:
            await ws.send_json(message)

    async def listen():
        while True:
            data = await ws.receive_text()
            if len(data) > 16384:
                raise ValueError("算法返回值过大")
            msg = check_reply(json.loads(data))
            if msg.get("type") == "stop":
                return
            slot = msg.get("slot", 0 if req.parallel == 1 else None)
            if (
                not req.algorithm.startswith("browser-")
                or type(slot) is not int
                or not 0 <= slot < len(incoming)
                or incoming[slot].full()
            ):
                raise ValueError("未知验证操作或并行编号")
            incoming[slot].put_nowait(msg)

    listener = asyncio.create_task(listen())
    runner = asyncio.create_task(evaluate(send, req, library, runs, incoming))
    try:
        done, _ = await asyncio.wait(
            [runner, listener], return_when=asyncio.FIRST_COMPLETED
        )
        if runner in done:
            await runner
        else:
            await listener
            runner.cancel()
            await asyncio.gather(runner, return_exceptions=True)
            await send({"type": "stopped"})
    finally:
        for task in [listener, runner]:
            task.cancel()
        await asyncio.gather(listener, runner, return_exceptions=True)


def register(app, folder, runs):
    """Register validation APIs before the simulator mounts its static files."""
    folder = Path(folder).resolve()
    runs = Path(runs).resolve()
    gate = asyncio.Lock()
    library = app.state.models = install(app, folder)

    @app.get("/val", include_in_schema=False)
    @app.get("/val/", include_in_schema=False)
    def redirect():
        # Older bookmarks enter the same React view as the header button.
        return RedirectResponse("/#test")

    @app.get("/val/api/catalog")
    def catalog():
        return {
            "algorithms": library.catalog(),
            "cases": [
                {"id": key, "label": label, "note": note}
                for key, (label, note) in CASES.items()
            ],
        }

    @app.post("/val/api/problem")
    def problem(data: Problem):
        return {"id": data.key, "scene": data.scene(), "problem": data}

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
        if name == "report.json":
            try:
                report = read_report(runs / run_id)
            except ValueError as exc:
                raise HTTPException(404) from exc
            return JSONResponse(report, headers={"Cache-Control": "no-store"})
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
