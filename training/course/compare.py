"""Fixed-exposure T0..T3 ablations. No promotion or selection is performed."""

import argparse
from hashlib import sha256
from pathlib import Path

import torch

from ..ppo import Rollout, append, optimize
from ..runtime import configure, save
from ..vector import VectorEnv
from .assessment import evaluate, write
from .learn import initial, parse, weights
from .progress import State
from .schedule import LESSONS, index_of


def main(argv=None):
    p = argparse.ArgumentParser(
        description="Run four matched velocity curricula, then measure OFF on P4"
    )
    p.add_argument(
        "--updates", type=int, default=1, help="PPO batches per sublesson per arm"
    )
    p.add_argument("--out", type=Path, required=True)
    cfg, rest = p.parse_known_args(argv)
    if cfg.updates < 1 or cfg.out.exists() and any(cfg.out.iterdir()):
        p.error("need positive updates and an empty directory")
    args = parse(["--out", str(cfg.out), "--workers", "0", *rest])
    if args.resume or args.reward != "base" or args.max_steps != 600:
        p.error("use --init, original reward and full episodes")
    if args.start != "00" or args.until != "18" or args.experiment != "T3":
        p.error("comparison always runs lessons 00–09 on all four arms")
    device = torch.device(
        ("cuda" if torch.cuda.is_available() else "cpu")
        if args.device == "auto"
        else args.device
    )
    batch = args.envs * args.rollout
    instructions = LESSONS[: index_of("09") + 1]
    args.steps = cfg.updates * len(instructions) * batch
    opts = {"ego": args.ego, "max_steps": 600, "reward": "base"}
    results = {
        "updates_per_lesson": cfg.updates,
        "steps_per_arm": args.steps,
        "seed": args.seed,
        "init_sha256": sha256(args.init.read_bytes()).hexdigest()
        if args.init
        else None,
        "diagnostic_only": True,
        "arms": {},
    }
    for arm in ("T0", "T1", "T2", "T3"):
        configure(args.seed, args.threads)
        args.experiment = arm
        args.out = cfg.out / arm
        args.out.mkdir(parents=True)
        policy, opt, _ = initial(args, device)
        state = State()
        for i, l in enumerate(instructions):
            state.index = i
            config = {
                "lesson": i,
                "review": False,
                "isolated": True,
                "experiment": arm,
                "options": opts,
            }
            with VectorEnv(args.envs, args.workers, args.seed, config) as vec:
                runner = Rollout(vec, policy, None, device, reward_scale=0.01)
                for _ in range(cfg.updates):
                    data, rows, _ = runner.collect(args.rollout, args.seq_len)
                    opt.param_groups[0]["lr"] = args.lr * (
                        1 - 0.9 * state.steps / max(1, args.steps - batch)
                    )
                    stats = optimize(policy, data, opt, args, device)
                    state.steps += batch
                    append(
                        args.out / "updates.jsonl",
                        [dict(lesson=l.name, steps=state.steps, **stats)],
                    )
                    append(args.out / "episodes.jsonl", rows)
            print(
                arm,
                l.name,
                "steps",
                state.steps,
                "loss",
                round(stats["loss"], 6),
                flush=True,
            )
        save(args.out / "diagnostic.pt", weights(policy, args, state))
        result = evaluate(
            policy,
            instructions[-1],
            opts,
            args.layouts,
            arm,
            args.out / "wall",
            paired_eval=False,
        )
        results["arms"][arm] = result["cases"]["wall"]["groups"]["D"]
        write(cfg.out / "comparison.json", results)
        print(arm, "wall D", results["arms"][arm], flush=True)


if __name__ == "__main__":
    main()
