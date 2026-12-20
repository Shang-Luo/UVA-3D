"""Short, real PPO updates on every map, without bypassing curriculum gates in train."""

import argparse
import json
import math
import os
from pathlib import Path


def main(argv=None):
    for key in ("OPENBLAS_NUM_THREADS", "OMP_NUM_THREADS", "MKL_NUM_THREADS"):
        os.environ[key] = "1"
    from .curriculum import STAGES
    from .ppo import train
    from .runtime import policy_load
    from .train import parse_args

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--device", default="cpu")
    parser.add_argument("--out", type=Path, default=Path("training/runs/smoke"))
    parser.add_argument("--workers", type=int, default=0)
    args = parser.parse_args(argv)
    previous = None
    for stage in STAGES:
        folder = args.out / stage
        options = [
            "--stage",
            stage,
            "--out",
            str(folder),
            "--headless",
            "--device",
            args.device,
            "--envs",
            "2",
            "--workers",
            str(args.workers),
            "--rollout",
            "16",
            "--seq-len",
            "8",
            "--batch-size",
            "2",
            "--epochs",
            "1",
            "--steps",
            "32",
            "--max-steps",
            "16",
            "--eval-every",
            "32",
            "--eval-episodes",
            "1",
            "--progress",
            "off",
        ]
        if previous:
            options += ["--init", str(previous)]
        train(parse_args(options))
        previous = folder / "latest.pt"
        _, state = policy_load(previous)
        metrics = json.loads((folder / "metrics.jsonl").read_text(encoding="utf8"))
        validation = json.loads(
            (folder / "validation.jsonl").read_text(encoding="utf8")
        )
        if not (
            state["stage"] == stage
            and state["steps"] == 32
            and metrics["minibatches"] > 0
            and math.isfinite(metrics["loss"])
            and metrics["interventions"] == 0
            and validation["interventions_per_1000"] == 0
        ):
            raise RuntimeError(f"试跑失败，请检查 {folder}")
    print(
        f"试跑完毕，{len(STAGES)} 个单机阶段各更新 32 步，干预次数为 0。此检查不评定通关率。"
    )


if __name__ == "__main__":
    main()
