"""Launch AeroSwarm with optional local controllers and a replay directory."""

import argparse
import sys
from ipaddress import IPv6Address
from pathlib import Path

import uvicorn

from backend.main import app, create_app

from .catalog import HERE


def main():
    parser = argparse.ArgumentParser(
        prog=f"{Path(sys.executable).name} -m val",
        description="AeroSwarm 仿真与测试",
        allow_abbrev=False,
    )
    parser.add_argument(
        "--host", required=True, help="监听主机名或 IP 地址，不含协议和端口"
    )
    parser.add_argument(
        "--port", required=True, type=int, help="监听端口，范围 1–65535"
    )
    parser.add_argument(
        "algorithm",
        type=Path,
        nargs="?",
        default=HERE / "algorithms",
        help="本机可信 .py / .pt 文件或目录",
    )
    parser.add_argument("--runs", type=Path, default=HERE / "runs")
    args = parser.parse_args()
    # An empty host can bind all interfaces. Port zero asks the OS to choose.
    if not args.host or any(
        c.isspace() or not c.isprintable() or c in "/\\@?#[]" for c in args.host
    ):
        parser.error("--host 必须是非空主机名或 IP 地址，不能包含协议、路径或空格")
    if not 1 <= args.port <= 65535:
        parser.error("--port 必须是 1 到 65535 之间的整数")
    display_host = args.host
    if ":" in args.host:
        try:
            IPv6Address(args.host)
        except ValueError:
            parser.error("--host 请单独填写主机名或 IP 地址，端口请用 --port 指定")
        display_host = f"[{args.host}]"
    if not (
        args.algorithm.is_dir()
        or (args.algorithm.is_file() and args.algorithm.suffix in {".py", ".pt"})
    ):
        parser.error("请指定存在的 .py、.pt 文件或目录")
    target = app
    if args.algorithm != HERE / "algorithms" or args.runs != HERE / "runs":
        target = create_app(args.algorithm, args.runs)
    print(
        f"AeroSwarm http://{display_host}:{args.port}/  ·  顶部「测试模式」", flush=True
    )
    uvicorn.run(
        target,
        host=args.host,
        port=args.port,
        ws_max_size=262144,
    )


if __name__ == "__main__":
    main()
