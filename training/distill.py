"""Student training. Use python -m training.distill {collect,fit,loop} --help."""

import argparse
import json
from itertools import islice
from pathlib import Path
from time import monotonic

import numpy as np
import torch

from .adapter import OBS_KEYS
from .env import STAGES
from .losses import DistillLoss
from .model import Policy
from .runtime import Logger, configure, policy_load, save, tensor_obs
from .trajectories import LABELS, checkpoint_id, collect, dataset


def _rows(paths):
    """Stream aircraft histories; do not load a whole dataset into memory."""
    for path in paths:
        with np.load(path, allow_pickle=False) as shard:
            arrays = {k: shard[k] for k in (*OBS_KEYS, *LABELS, "valid", "reset")}
        for i in range(len(arrays["valid"])):
            yield {k: value[i] for k, value in arrays.items()}


def _chunks(paths, size, length):
    """Pad shorter rows only at the end. Each batch begins at an episode reset."""
    rows = _rows(paths)
    while batch := list(islice(rows, size)):
        longest = max(len(row["valid"]) for row in batch)
        for start in range(0, longest, length):
            count = min(length, longest - start)
            chunk = {}
            for key, value in batch[0].items():
                dest = np.zeros((len(batch), count, *value.shape[1:]), value.dtype)
                for i, row in enumerate(batch):
                    part = row[key][start : start + count]
                    dest[i, : len(part)] = part
                chunk[key] = dest
            yield start, chunk


def _losses(args, student, objective, paths, size, rng, repeat=False):
    """Recompute recurrent state, including during platform-controlled segments."""
    while True:
        if rng is not None:
            rng.shuffle(paths)
        samples = 0
        for start, chunk in _chunks(paths, size, args.seq_len):
            if start == 0:
                hidden = None
            batch = tensor_obs(chunk, args.device)
            obs = {k: batch[k] for k in OBS_KEYS}
            out = student(obs, hidden, batch["reset"])
            hidden = out["h_next"].detach()
            count = int(chunk["valid"].sum())
            if count:
                samples += count
                yield (
                    objective(out, batch, batch["valid"], obs["lidar_mask"].any(-1)),
                    count,
                )
        if samples == 0:
            raise ValueError("No policy-controlled steps in this dataset")
        if not repeat:
            break


def _epoch(args, student, objective, paths, optimizer=None, rng=None, replay=None):
    """Pair new chunks with old chunks, each normalized over its own valid steps."""
    student.train(optimizer is not None)
    totals = {}
    weight = steps = 0
    size = args.batch_size
    if replay is not None:
        size //= 2
        old = _losses(args, student, objective, replay, size, rng, repeat=True)
    with torch.set_grad_enabled(optimizer is not None):
        for losses, count in _losses(args, student, objective, paths, size, rng):
            w = count
            if replay is not None:
                other, previous_count = next(old)
                losses = {k: (v + other[k]) * 0.5 for k, v in losses.items()}
                count += previous_count
                w = 1
            if not torch.isfinite(losses["loss"]):
                raise FloatingPointError("Non-finite student loss")
            if optimizer is not None:
                optimizer.zero_grad(set_to_none=True)
                losses["loss"].backward()
                torch.nn.utils.clip_grad_norm_(
                    optimizer.param_groups[0]["params"], 0.5, error_if_nonfinite=True
                )
                optimizer.step()
            for key, value in losses.items():
                totals[key] = totals.get(key, 0) + value.detach() * w
            weight += w
            steps += count
    return {"steps": steps, **{k: float(v / weight) for k, v in totals.items()}}


def fit(args):
    meta, train, validation = dataset(args.data)
    loop = args.mode == "loop"
    state = {}
    if loop:
        if checkpoint_id(args.teacher) != meta["teacher_sha256"]:
            raise ValueError("Use the same frozen teacher as offline collection")
        seeds = {row["seed"] for row in meta["episodes"]}
        if seeds.intersection(
            range(args.seed, args.seed + args.rounds * args.episodes)
        ):
            raise ValueError("Choose a loop --seed range disjoint from offline data")
        student, state = policy_load(args.student, args.device)
        if (
            student.kind != "student"
            or state.get("teacher_sha256") != meta["teacher_sha256"]
        ):
            raise ValueError("Use a distilled student from this teacher")
        args.policy_only |= state["policy_only"]
    else:
        student = Policy("student").to(args.device)
    risk_weight = 0.1 if meta["risk_ok"] and not args.policy_only else 0.0
    objective = DistillLoss(args.policy_only, risk_weight, args.value_weight).to(
        args.device
    )
    if loop:
        objective.load_state_dict(state["projections"])
    params = [*student.parameters(), *objective.parameters()]
    optimizer = torch.optim.Adam(params, lr=args.lr)
    rng = np.random.default_rng(args.seed)
    best = float("inf")
    with Logger(args.out) as log:
        (args.out / "config.json").write_text(
            json.dumps(vars(args), indent=2, default=str), encoding="utf-8"
        )
        log.message(
            f"teacher={meta['teacher_sha256']} train={len(train)} validation={len(validation)} "
            f"policy_only={args.policy_only} risk_weight={risk_weight}"
        )
        for iteration in range(1, args.rounds + 1):
            if loop:
                current = collect(
                    args,
                    args.out / f"round-{iteration:02}",
                    args.seed + (iteration - 1) * args.episodes,
                    args.student if iteration == 1 else args.out / "latest.pt",
                )
            else:
                current = train
            for epoch in range(1, args.epochs + 1):
                started = monotonic()
                stats = _epoch(
                    args,
                    student,
                    objective,
                    current,
                    optimizer,
                    rng,
                    train if loop else None,
                )
                val = _epoch(args, student, objective, validation)
                elapsed = monotonic() - started
                log.log(
                    {
                        "round": iteration,
                        "epoch": epoch,
                        **stats,
                        **{"val_" + k: v for k, v in val.items()},
                        "seconds": elapsed,
                        "steps_per_second": (stats["steps"] + val["steps"]) / elapsed,
                    }
                )
                checkpoint = {
                    "kind": "student",
                    "model": student.state_dict(),
                    "projections": objective.state_dict(),
                    "policy_only": args.policy_only,
                    "teacher_sha256": meta["teacher_sha256"],
                    "risk_ok": False,
                    "round": iteration,
                    "epoch": epoch,
                    "val_loss": val["loss"],
                }
                save(args.out / "latest.pt", checkpoint)
                if val["loss"] < best:
                    best = val["loss"]
                    save(args.out / "best.pt", checkpoint)
            if loop:
                train.extend(current)


def parse_args(argv=None):
    p = argparse.ArgumentParser(description=__doc__)
    sub = p.add_subparsers(dest="mode", required=True)
    for mode, help_text in (
        ("collect", "collect complete, teacher-driven NPZ episodes"),
        ("fit", "train on offline trajectories"),
        (
            "loop",
            "run student, relabel with the frozen teacher and replay 50% old data",
        ),
    ):
        q = sub.add_parser(mode, help=help_text, description=help_text)
        q.add_argument(
            "--data", type=Path, required=True, help="offline trajectory directory"
        )
        q.add_argument(
            "--seed",
            type=int,
            default={"collect": 42000, "fit": 17, "loop": 142000}[mode],
        )
        q.add_argument("--device", default="cpu", help="auto, cpu, cuda, cuda:0 or mps")
        q.add_argument("--threads", type=int, default=1)
        if mode != "fit":
            q.add_argument("--teacher", type=Path, required=True)
            q.add_argument(
                "--workers",
                type=int,
                default=1,
                help="headless collectors; use CPU for parallel sampling",
            )
            q.add_argument(
                "--stage",
                nargs="+",
                choices=STAGES,
                default=["gate", "scripted", "swarm2"]
                if mode == "loop"
                else list(STAGES[:5]),
            )
            q.add_argument(
                "--episodes", type=int, default=100 if mode == "loop" else 1000
            )
            q.add_argument("--max-steps", type=int, default=600)
            q.add_argument("--delay", type=int, default=0)
            q.add_argument("--drop", type=float, default=0.0)
            q.add_argument("--blackout", type=float, default=0.0)
        if mode != "collect":
            q.add_argument("--out", type=Path, required=True)
            q.add_argument("--epochs", type=int, default=1 if mode == "loop" else 10)
            q.add_argument("--batch-size", type=int, default=16)
            q.add_argument("--seq-len", type=int, default=32)
            q.add_argument("--lr", type=float, default=3e-4)
            q.add_argument(
                "--policy-only", action="store_true", help="KL-only ablation"
            )
            q.add_argument("--value-weight", type=float, default=0.0)
        if mode == "loop":
            q.add_argument("--student", type=Path, required=True)
            q.add_argument("--rounds", type=int, default=3)
        else:
            q.set_defaults(rounds=1)
    args = p.parse_args(argv)
    for key in (
        "epochs",
        "batch_size",
        "seq_len",
        "lr",
        "episodes",
        "threads",
        "max_steps",
        "workers",
        "rounds",
    ):
        if not getattr(args, key, 1) > 0:
            p.error(f"--{key.replace('_', '-')} must be positive")
    if args.mode == "loop" and args.batch_size % 2:
        p.error("closed-loop batches need an even --batch-size")
    if (
        args.seed < 0
        or getattr(args, "delay", 0) < 0
        or getattr(args, "value_weight", 0) < 0
    ):
        p.error("seed, delay and value-weight must be non-negative")
    if not all(0 <= getattr(args, k, 0) <= 1 for k in ("blackout", "drop")):
        p.error("probabilities must be in [0,1]")
    if args.mode != "collect" and any(
        (args.out / k).exists() for k in ("metrics.csv", "latest.pt", "best.pt")
    ):
        p.error("select a fresh --out for each run")
    return args


def main(argv=None):
    args = parse_args(argv)
    configure(args.seed, args.threads)
    if args.device == "auto":
        args.device = "cuda" if torch.cuda.is_available() else "cpu"
    if args.mode == "collect":
        collect(args, args.data, args.seed)
    else:
        fit(args)


if __name__ == "__main__":
    main()
