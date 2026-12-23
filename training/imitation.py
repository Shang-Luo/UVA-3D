"""Behavior cloning from the platform's non-neural Navigator."""

import argparse
import json
import math
from concurrent.futures import ProcessPoolExecutor
from multiprocessing import get_context
from pathlib import Path

import numpy as np
import torch
from tqdm import tqdm

from .adapter import ACTION_SPACE, OBS_KEYS
from .env import STAGES
from .expert import collect_episode
from .model import Policy
from .runtime import configure, policy_load, save, tensor_obs
from .sequences import chunks

SCHEMA = "navigator-bc-v1"


def collect(args):
    stages = args.stage or ["wall"]
    if len(set(stages)) != len(stages):
        raise ValueError("Duplicate stage")
    args.data.mkdir(parents=True, exist_ok=False)
    tasks = [
        (args.data, stage, args.seed + i, args.max_steps, args.noise_std)
        for stage in stages
        for i in range(args.episodes)
    ]
    with ProcessPoolExecutor(args.workers, mp_context=get_context("spawn")) as pool:
        rows = list(tqdm(pool.map(collect_episode, tasks), total=len(tasks)))
    missing = []
    for stage in stages:
        good = [r for r in rows if r["stage"] == stage and r["result"] == "success"]
        print(f"{stage}: {len(good)}/{args.episodes} successful demonstrations")
        if len(good) < 2:
            missing.append(stage)
            continue
        # Reserve entire successful episodes, never adjacent windows of one flight.
        n = max(1, len(good) // 5)
        for i, row in enumerate(good):
            row["split"] = "validation" if i < n else "train"
    meta = {
        "schema": SCHEMA,
        "action_space": ACTION_SPACE,
        "max_steps": args.max_steps,
        "noise_std": args.noise_std,
        "episodes": rows,
        "incomplete": missing,
    }
    (args.data / "manifest.json").write_text(
        json.dumps(meta, indent=2), encoding="utf-8"
    )
    if missing:
        raise ValueError(
            f"Need at least two successes per stage. Retry with more episodes: {missing}"
        )


def dataset(directory):
    meta = json.loads((directory / "manifest.json").read_text(encoding="utf-8"))
    if (
        meta["schema"] != SCHEMA
        or meta["action_space"] != ACTION_SPACE
        or meta["incomplete"]
    ):
        raise ValueError("Incomplete or incompatible Navigator dataset")
    splits = {"train": [], "validation": []}
    seen = set()
    for row in meta["episodes"]:
        if row["result"] != "success":
            continue
        name = f"{row['stage']}-{row['seed']}.npz"
        if name in seen or row["file"] != name or row["stage"] not in STAGES:
            raise ValueError("Duplicate or inconsistent demonstration")
        seen.add(name)
        splits[row["split"]].append(directory / name)
    if not all(splits.values()):
        raise ValueError("Both train and validation episodes are required")
    return splits["train"], splits["validation"]


def epoch(policy, paths, args, optimizer=None):
    """Truncated BPTT with losses only on non-padded, policy-controlled frames."""
    policy.train(optimizer is not None)
    total, count = 0.0, 0
    with torch.set_grad_enabled(optimizer is not None):
        for start, data in chunks(paths, args.batch_size, args.seq_len, ("action",)):
            if start == 0:
                hidden = None
            batch = tensor_obs(data, args.device)
            obs = {k: batch[k] for k in OBS_KEYS}
            out = policy(obs, hidden, batch["reset"])
            hidden = out["h_next"].detach()
            n = int(data["valid"].sum())
            if not n:
                continue
            delta = (out["acceleration"] - batch["action"])[batch["valid"]]
            loss = delta.square().mean()
            if not torch.isfinite(loss):
                raise FloatingPointError("Non-finite acceleration loss")
            if optimizer is not None:
                optimizer.zero_grad(set_to_none=True)
                loss.backward()
                torch.nn.utils.clip_grad_norm_(
                    policy.parameters(), 0.5, error_if_nonfinite=True
                )
                optimizer.step()
            total += loss.detach().item() * n
            count += n
    if not count:
        raise ValueError("No manual expert actions")
    return total / count


def fit(args):
    train, validation = dataset(args.data)
    configure(args.seed, args.threads)
    if args.init:
        policy, _ = policy_load(args.init, args.device)
    else:
        policy = Policy("teacher").to(args.device)
    optimizer = torch.optim.Adam(policy.parameters(), lr=args.lr)
    rng = np.random.default_rng(args.seed)
    best = math.inf
    config = json.loads(json.dumps(vars(args), default=str))
    args.out.mkdir(parents=True, exist_ok=False)
    with (args.out / "metrics.jsonl").open("w", encoding="utf-8") as log:
        for i in range(1, args.epochs + 1):
            rng.shuffle(train)
            metrics = {
                "epoch": i,
                "train_mse": epoch(policy, train, args, optimizer),
                "validation_mse": epoch(policy, validation, args),
            }
            print(json.dumps(metrics), file=log, flush=True)
            print(metrics, flush=True)
            state = dict(
                model=policy.state_dict(),
                kind=policy.kind,
                action_space=ACTION_SPACE,
                args=config,
                source=SCHEMA,
                risk_ok=False,
                **metrics,
            )
            save(args.out / "latest.pt", state)
            if metrics["validation_mse"] < best:
                best = metrics["validation_mse"]
                save(args.out / "best.pt", state)


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    modes = parser.add_subparsers(dest="mode", required=True)
    c = modes.add_parser(
        "collect", help="roll out Navigator in the acceleration environment"
    )
    f = modes.add_parser("fit", help="train a policy on successful demonstrations")
    for p in (c, f):
        p.add_argument("--data", type=Path, required=True)
        p.add_argument("--seed", type=int, default=17)
    c.add_argument(
        "--stage", choices=STAGES, action="append", help="repeatable, default wall"
    )
    c.add_argument("--episodes", type=int, default=32, help="attempts per stage")
    c.add_argument("--max-steps", type=int, default=600)
    c.add_argument(
        "--noise-std",
        type=float,
        default=0.0,
        help="exploration noise in m/s² on executed actions only",
    )
    c.add_argument("--workers", type=int, default=1)
    f.add_argument("--out", type=Path, required=True)
    f.add_argument("--init", type=Path)
    f.add_argument("--epochs", type=int, default=30)
    f.add_argument("--lr", type=float, default=3e-4)
    f.add_argument("--batch-size", type=int, default=8)
    f.add_argument("--seq-len", type=int, default=32)
    f.add_argument("--device", default="cpu")
    f.add_argument("--threads", type=int, default=1)
    args = parser.parse_args(argv)
    if args.seed < 0:
        parser.error("seed must be nonnegative")
    if args.mode == "collect":
        if not (0 <= args.noise_std < math.inf):
            parser.error("noise-std must be finite and nonnegative")
        if args.episodes < 2 or min(args.workers, args.max_steps) < 1:
            parser.error(
                "need at least two episodes and positive workers and max-steps"
            )
        collect(args)
    else:
        if min(args.threads, args.epochs, args.batch_size, args.seq_len) < 1 or not (
            0 < args.lr < math.inf
        ):
            parser.error("need positive training settings and finite learning rate")
        fit(args)


if __name__ == "__main__":
    main()
