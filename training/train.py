"""Run from the repository root with python -m training.train."""

import argparse
import math
import os
from pathlib import Path


def parse_args(argv=None):
    from .env import STAGES

    p = argparse.ArgumentParser(
        description="PointNet/attention PPO, direct acceleration (m/s²), no safety intervention",
        formatter_class=argparse.ArgumentDefaultsHelpFormatter,
    )
    p.add_argument(
        "--out", type=Path, default=Path("training/runs/accel"), help="run directory"
    )
    p.add_argument(
        "--stage", choices=STAGES, default=STAGES[0], help="initial training scene"
    )
    p.add_argument(
        "--curriculum",
        action="store_true",
        help="advance only after two passing fixed validations",
    )
    p.add_argument(
        "--stage-budget",
        type=int,
        default=500000,
        help="stop for review if stage is still failing",
    )
    p.add_argument(
        "--steps",
        type=int,
        default=100000,
        help="total environment transitions, rounded up to a rollout",
    )
    p.add_argument(
        "--max-steps", type=int, default=600, help="episode time limit in policy steps"
    )
    p.add_argument("--envs", type=int, default=32, help="parallel simulator instances")
    p.add_argument(
        "--workers",
        type=int,
        default=min(4, os.cpu_count() or 1),
        help="subprocesses, 0 for serial execution",
    )
    p.add_argument(
        "--threads", type=int, default=1, help="PyTorch CPU threads in the learner"
    )
    p.add_argument("--device", default="auto", help="auto, cpu, cuda, cuda:0 or mps")
    p.add_argument("--seed", type=int, default=17)
    p.add_argument(
        "--rollout", type=int, default=256, help="steps per environment per PPO update"
    )
    p.add_argument(
        "--seq-len", type=int, default=32, help="truncated backpropagation chunk length"
    )
    p.add_argument("--batch-size", type=int, default=16, help="sequences per minibatch")
    p.add_argument("--epochs", type=int, default=4)
    p.add_argument(
        "--lr",
        type=float,
        default=3e-4,
        help="initial Adam learning rate, decayed linearly to 10% at the total budget",
    )
    p.add_argument(
        "--eval-every",
        type=int,
        default=50000,
        help="validation interval in env steps, also evaluate at end",
    )
    p.add_argument(
        "--eval-episodes",
        type=int,
        default=20,
        help="fixed validation size, 0 to skip (no best.pt)",
    )
    p.add_argument("--eval-seed", type=int, default=2100000)
    p.add_argument(
        "--delay",
        type=int,
        default=0,
        help="delayed perception packets, units of 100 ms",
    )
    p.add_argument(
        "--drop", type=float, default=0.0, help="packet loss probability per step"
    )
    p.add_argument(
        "--blackout",
        type=float,
        default=0.0,
        help="probability of explicit loss of beacon lock per step",
    )
    p.add_argument(
        "--kind",
        choices=["teacher", "no_gru", "student", "attention"],
        default="teacher",
    )
    p.add_argument(
        "--resume", type=Path, help="restore PPO state; --steps is the new total"
    )
    p.add_argument(
        "--init", type=Path, help="initialize weights, e.g. a distilled student"
    )
    p.add_argument(
        "--teacher",
        type=Path,
        help="frozen teacher for optional online student fine-tuning",
    )
    p.add_argument(
        "--warmup-epochs",
        type=int,
        default=1,
        help="fit student value head on first rollout before fine-tuning",
    )
    p.add_argument(
        "--save-every",
        type=int,
        default=0,
        help="also keep a numbered checkpoint every N updates",
    )
    p.add_argument(
        "--keep-intermediate",
        type=int,
        default=20,
        help="retain this many checkpoints spread across the run (0 to disable)",
    )
    p.add_argument(
        "--progress",
        choices=("auto", "on", "off"),
        default="auto",
        help="show tqdm for training and validation (auto uses a terminal only)",
    )
    mode = p.add_mutually_exclusive_group()
    mode.add_argument(
        "--headless",
        dest="render",
        action="store_false",
        help="no graphics, display or web process",
    )
    mode.add_argument(
        "--render",
        action="store_true",
        help="save an offline HTML trajectory for worker 0 on episode end",
    )
    p.set_defaults(render=False)
    p.add_argument(
        "--window", type=int, default=32, help="attention frames including current"
    )
    p.add_argument("--width", type=int, default=256)
    p.add_argument("--layers", type=int, default=6)
    p.add_argument("--heads", type=int, default=8)
    a = p.parse_args(argv)
    for k in (
        "steps",
        "max_steps",
        "envs",
        "threads",
        "rollout",
        "seq_len",
        "batch_size",
        "epochs",
        "eval_every",
        "stage_budget",
        "warmup_epochs",
    ):
        if getattr(a, k) <= 0:
            p.error(f"--{k.replace('_', '-')} must be positive")
    if min(a.seed, a.eval_seed, a.workers, a.delay, a.eval_episodes, a.save_every) < 0:
        p.error("seeds, workers, delay and intervals cannot be negative")
    if a.keep_intermediate < 0:
        p.error("--keep-intermediate cannot be negative")
    if not math.isfinite(a.lr) or a.lr <= 0:
        p.error("--lr must be positive and finite")
    if a.kind != "attention" and not (a.resume or a.init) and a.rollout % a.seq_len:
        p.error("--rollout must be divisible by --seq-len")
    if not (0 <= a.drop <= 1 and 0 <= a.blackout <= 1):
        p.error("probabilities must be in [0,1]")
    if a.resume and a.init:
        p.error("choose --resume or --init")
    if a.teacher and not a.resume and not a.init:
        p.error("provide --init with a distilled student for fine-tuning")
    if a.curriculum and not a.eval_episodes:
        p.error("--curriculum requires --eval-episodes > 0")
    if not a.resume and any(
        (a.out / f).exists() for f in ("metrics.csv", "latest.pt", "best.pt")
    ):
        p.error(
            "output directory already holds a run; choose a new --out or pass --resume"
        )
    return a


def main():
    # Set these before importing NumPy. Spawned simulator processes inherit the limits
    # and never import the learner, Torch, or an accelerator runtime.
    for k in ("OPENBLAS_NUM_THREADS", "OMP_NUM_THREADS", "MKL_NUM_THREADS"):
        os.environ[k] = "1"
    args = parse_args()
    from .ppo import train

    train(args)


if __name__ == "__main__":
    main()
