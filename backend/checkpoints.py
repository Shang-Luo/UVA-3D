"""A server-lifetime collection of policies shared by simulation and test modes."""

import asyncio
from hashlib import sha256
from io import BytesIO
from pathlib import Path
from urllib.parse import unquote, urlsplit
from zipfile import ZipFile

from fastapi import HTTPException, Request

from training.adapter import ActionSpaceError

from .catalog import MODEL_INSTALL_HINT, controllers
from .flight import Network

MAX_BYTES = 32 * 1024 * 1024
MAX_MODELS = 32


class Library:
    def __init__(self, folder):
        self.folder = folder
        # Policy parameters are read-only. Hidden states belong to each flight.
        self.imported = {}

    def catalog(self):
        local = [meta for meta, _ in controllers(self.folder).values()]
        return [meta for meta, _ in self.imported.values()] + local

    def resolve(self, key):
        if key in self.imported:
            meta, network = self.imported[key]
            return meta, None, network
        entry = controllers(self.folder).get(key)
        if entry is None:
            raise ValueError("算法已更改或不存在，请刷新算法列表")
        meta, path = entry
        if meta.get("error"):
            raise ValueError(meta["error"])
        if meta["kind"] == "py":
            return meta, path, None
        try:
            return meta, path, Network(path)
        except ImportError as exc:
            raise ValueError(MODEL_INSTALL_HINT) from exc
        except Exception as exc:
            raise ValueError("模型无法加载，请检查依赖及检查点的完整性") from exc

    def load(self, name, content):
        digest = sha256(content.getbuffer()).hexdigest()
        key = "pt-" + digest
        if key in self.imported:
            return self.imported[key]
        if len(self.imported) >= MAX_MODELS:
            raise HTTPException(
                409, "本次服务已导入 32 个模型，请重启或使用本机算法目录"
            )
        # Only modern torch.save archives. Do not dispatch to legacy pickle,
        # TorchScript, exported programs or user-provided Python modules.
        try:
            if content.read(4) != b"PK\x03\x04":
                raise ValueError
            with ZipFile(content) as archive:
                records = archive.infolist()
                if (
                    len(records) > 2048
                    or sum(r.file_size for r in records) > MAX_BYTES
                    or not any(r.filename.endswith("/data.pkl") for r in records)
                    or any(
                        r.filename.endswith("/constants.pkl") or "/code/" in r.filename
                        for r in records
                    )
                ):
                    raise ValueError
            import torch

            if tuple(int(v) for v in torch.__version__.split(".")[:2]) < (2, 6):
                raise ImportError("PyTorch >= 2.6 is required for web uploads")
            content.seek(0)
            network = Network(content)
        except ImportError as exc:
            raise HTTPException(503, MODEL_INSTALL_HINT) from exc
        except ActionSpaceError as exc:
            raise HTTPException(422, str(exc)) from exc
        except Exception as exc:
            raise HTTPException(
                422,
                "无法读取模型，请使用本项目训练保存的完整 .pt 检查点，确认文件完好且模型参数有效",
            ) from exc
        meta = dict(
            id=key,
            kind="pt",
            name=name,
            sha256=digest,
            imported=True,
            **network.metadata,
        )
        return meta, network


def install(app, folder):
    library = Library(Path(folder).resolve())
    upload_lock = asyncio.Lock()

    @app.get("/api/checkpoints")
    def checkpoints():
        return [m for m in library.catalog() if m["kind"] == "pt"]

    @app.post("/api/checkpoints")
    async def upload(request: Request):
        origin = request.headers.get("origin")
        if origin and urlsplit(origin).netloc != request.headers.get("host"):
            raise HTTPException(403, "请从当前仿真页面导入")
        if request.headers.get("content-type") != "application/octet-stream":
            raise HTTPException(415, "请选择 .pt 文件")
        # This name is a display label only, never a filesystem path.
        name = unquote(request.headers.get("x-val-filename", ""))
        if (
            not 3 < len(name) <= 180
            or not name.isprintable()
            or not name.lower().endswith(".pt")
            or any(c in name for c in ("/", "\\"))
        ):
            raise HTTPException(400, "请选择文件名有效的 .pt 检查点")
        if upload_lock.locked():
            raise HTTPException(409, "正在导入另一个模型，请稍后重试")
        async with upload_lock:
            with BytesIO() as data:
                async for chunk in request.stream():
                    if data.tell() + len(chunk) > MAX_BYTES:
                        raise HTTPException(413, "模型文件不能超过 32 MiB")
                    data.write(chunk)
                if not data.tell():
                    raise HTTPException(400, "模型文件为空")
                data.seek(0)
                meta, network = await asyncio.to_thread(library.load, name, data)
                library.imported[meta["id"]] = (meta, network)
                return meta

    return library
