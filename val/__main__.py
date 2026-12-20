"""Launch AeroSwarm with optional local controllers and a replay directory."""

import argparse
from pathlib import Path

import uvicorn

from backend.main import app, create_app

from .catalog import HERE


def main():
    parser = argparse.ArgumentParser(description="AeroSwarm 仿真与测试")
    parser.add_argument(
        "algorithm",
        type=Path,
        nargs="?",
        default=HERE / "algorithms",
        help="本机可信 .py / .pt 文件或目录",
    )
    parser.add_argument("--runs", type=Path, default=HERE / "runs")
    parser.add_argument("--port", type=int, default=3000)
    parser.add_argument("--host", default="127.0.0.1")
    args = parser.parse_args()
    if not (
        args.algorithm.is_dir()
        or (args.algorithm.is_file() and args.algorithm.suffix in {".py", ".pt"})
    ):
        parser.error("请指定存在的 .py、.pt 文件或目录")
    target = app
    if args.algorithm != HERE / "algorithms" or args.runs != HERE / "runs":
        target = create_app(args.algorithm, args.runs)
    print(f"AeroSwarm http://{args.host}:{args.port}/  ·  顶部「测试模式」", flush=True)
    uvicorn.run(
        target,
        host=args.host,
        port=args.port,
        ws_max_size=262144,
    )


if __name__ == "__main__":
    main()
