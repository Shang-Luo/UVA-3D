"""Start the self-contained validation UI and the original simulator."""

import argparse
from pathlib import Path

import uvicorn

from .catalog import HERE
from .server import serve


def main():
    parser = argparse.ArgumentParser(description="AeroSwarm 算法验证")
    parser.add_argument(
        "algorithm",
        type=Path,
        nargs="?",
        default=HERE / "algorithms",
        help="本机可信 .py / .pt 文件或目录",
    )
    parser.add_argument("--runs", type=Path, default=HERE / "runs")
    parser.add_argument("--port", type=int, default=3012)
    parser.add_argument("--host", default="127.0.0.1")
    args = parser.parse_args()
    if not (
        args.algorithm.is_dir()
        or (args.algorithm.is_file() and args.algorithm.suffix in {".py", ".pt"})
    ):
        parser.error("请指定存在的 .py、.pt 文件或目录")
    print(f"验证页面 http://{args.host}:{args.port}/val/", flush=True)
    uvicorn.run(
        serve(args.algorithm, args.runs),
        host=args.host,
        port=args.port,
        ws_max_size=262144,
    )


if __name__ == "__main__":
    main()
