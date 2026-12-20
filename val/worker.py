"""Fresh interpreter per episode for trusted files installed by the local operator."""

import contextlib
import json
import runpy
import sys
from pathlib import Path


def reply(**packet):
    print(
        json.dumps(packet, allow_nan=False, separators=(",", ":")),
        file=output,
        flush=True,
    )


def main():
    path = Path(sys.argv[1])
    sys.path.insert(0, str(path.parent))
    # Algorithm logging should never be confused with a command on stdout.
    with contextlib.redirect_stdout(sys.stderr):
        scope = runpy.run_path(str(path), run_name="algorithm")
        step = scope.get("step")
        if not callable(step):
            raise TypeError("请定义同步函数 step(state)")
        reply(ready=True)
        for line in sys.stdin:
            reply(commands=step(json.loads(line)))


if __name__ == "__main__":
    output = sys.stdout
    try:
        main()
    except Exception as exc:  # noqa: BLE001 - report the user algorithm exception
        reply(error=f"{type(exc).__name__} · {str(exc)[:320]}")
