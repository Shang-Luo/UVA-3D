"""Deterministic diagnostics, admission tests and held-out official cases."""

import argparse
import json
from collections import Counter
from dataclasses import replace
from pathlib import Path
from statistics import median

import numpy as np
import torch

from ..model import project
from ..runtime import configure, policy_load, tensor_obs
from ..vector import VectorEnv, stack
from .episode import AssessmentBatch
from .schedule import BLIND, DEV, LESSONS, OFF, PLATFORM, TASKS, Lesson, index_of


def write(path, value):
    path.parent.mkdir(exist_ok=True, parents=True)
    tmp = path.with_suffix(".tmp")
    tmp.write_text(
        json.dumps(value, ensure_ascii=False, allow_nan=False, indent=2),
        encoding="utf8",
    )
    tmp.replace(path)


def official(case):
    return Lesson("18", case, 4, "original", "none", OFF, "D")


def summarize(rows):
    n = len(rows)
    if not n:
        raise ValueError("empty evaluation")

    def count(k):
        return sum(bool(r[k]) for r in rows)

    def rate(k):
        return count(k) / n

    times = [r["time"] for r in rows if r["success"]]
    on = [r for r in rows if r["mode"] in "AC"]
    for r in rows:
        if r["mode"] in "BD" and r["modified"]:
            raise AssertionError("OFF intervention")
    choices = [r["wide"] for r in rows if r["wide"] is not None]
    walls = [r for r in rows if r["case"] == "wall"]
    sides = {}
    for label in (-1, 1):
        group = [
            r for r in rows if r.get("layout_side", 1 if r["mirror"] else -1) == label
        ]
        if group:
            sides[str(label)] = {
                field: sum(bool(r[field]) for r in group) / len(group)
                for field in ("success", "collision", "timeout")
            } | {"n": len(group)}
    other = n - count("success") - count("collision") - count("timeout")
    return {
        "n": n,
        "success": rate("success"),
        "task_success": rate("task_success"),
        "collision": rate("collision"),
        "timeout": rate("timeout"),
        "other": other,
        "crossed": rate("crossed"),
        "parking": sum(r["parked"] for r in walls) / max(1, len(walls)),
        "median": median(times) if times else None,
        "p90": float(np.percentile(times, 90)) if times else None,
        "modified": sum(r["modified"] for r in rows),
        "intervention_rate": sum(r["changed"] for r in on)
        / max(1, sum(r["autonomous"] for r in on)),
        "takeover_rate": sum(r["changed"] > 0 for r in on) / max(1, len(on)),
        "dependence": sum(r["dependent"] for r in on),
        "platform_ticks": sum(r["platform_ticks"] for r in rows),
        "rejected_ticks": sum(r["rejected"] for r in rows),
        "collision_at": dict(Counter(r["collision"] for r in rows if r["collision"])),
        "choice": dict(Counter(str(r["side"]) for r in walls)),
        "wide_rate": sum(choices) / len(choices) if choices else None,
        "sides": sides,
        "side_gap": max(g["success"] for g in sides.values())
        - min(g["success"] for g in sides.values()),
        "weakest": min(g["success"] for g in sides.values()),
        "reward": sum(r["reward"] for r in rows) / n,
    }


def passes(s, case, blind=False):
    def ok(m):
        return m["success"] >= 0.90 and m["collision"] <= 0.05 and m["timeout"] <= 0.05

    if blind:
        return s["n"] >= 100 and ok(s)
    if case == "wall":
        return len(s["sides"]) == 2 and all(
            m["n"] >= 20 and ok(m) for m in s["sides"].values()
        )
    return s["n"] >= 40 and ok(s)


def score(s):
    if not s["success"] or s["collision"] > 0.05:
        return None
    return (s["weakest"], s["success"], -s["collision"], -s["median"])


def paired(summaries):
    gaps = {
        f"{a}-{b}": summaries[a]["success"] - summaries[b]["success"]
        for a, b in ("AB", "CD", "BD")
        if a in summaries and b in summaries
    }
    return {"gaps": gaps, "watch": [k for k, v in gaps.items() if v > 0.1000001]}


@torch.inference_mode()
def trials(model, specs, options, experiment="T3", out=None, width=16, pool=None):
    """Keep policy inference batched on one device, parallelize CPU physics only."""
    device = next(model.parameters()).device
    model.eval()
    rows = []
    pipes = pool.pipes if pool else []
    for at in range(0, len(specs), width):
        batch = specs[at : at + width]
        if pipes:
            sizes = []
            for pipe, indices in zip(
                pipes, np.array_split(np.arange(len(batch)), len(pipes))
            ):
                part = [batch[i] for i in indices]
                sizes.append(len(part))
                pipe.send(("eval_reset", part, options, experiment, bool(out)))
            obs = pool.receive()
        else:
            local = AssessmentBatch(batch, options, experiment, bool(out))
            obs = local.observations()
        hidden = None
        while obs:
            y = model(
                {k: v[:, None] for k, v in tensor_obs(stack(obs), device).items()},
                hidden,
            )
            mu = y["mu"][:, 0]
            actions, means = project(mu).cpu().numpy(), mu.cpu().numpy()
            if pipes:
                start = 0
                for pipe, size in zip(pipes, sizes):
                    stop = start + size
                    pipe.send(("eval_step", actions[start:stop], means[start:stop]))
                    start = stop
                results = pool.receive()
                start = 0
                for i, size in enumerate(sizes):
                    sizes[i] = sum(
                        o is not None for o, _, _ in results[start : start + size]
                    )
                    start += size
            else:
                results = local.step(actions, means)
            obs, keep = [], []
            for i, (next_obs, row, failure) in enumerate(results):
                if next_obs is not None:
                    obs.append(next_obs)
                    keep.append(i)
                else:
                    rows.append(row)
                    if failure:
                        path = out / f"{row['case']}-{row['mode']}-failure.json"
                        if not path.exists():
                            write(path, failure)
            hidden = y["h_next"][:, keep]
    return rows


def evaluate(
    model,
    lesson,
    options,
    layouts=20,
    experiment="T3",
    out=None,
    split="dev",
    paired_eval=True,
    pool=None,
):
    if split != "dev" and not lesson.official:
        raise ValueError("formal tests require original problems")
    if split != "dev" and options["max_steps"] != 600:
        raise ValueError("official evaluation requires 600 steps")
    if split == "platform":
        # The public simulator now uses expanded perimeter walls. Keep the
        # original P4 benchmark and the platform compatibility run separate.
        lesson = replace(lesson, field=0)
    summaries = {}
    all_rows = []
    cases = TASKS if lesson.case == "mixed" else [lesson.case]
    for case in cases:
        primary = lesson.primary if experiment not in ("T0", "T1") else "D"
        modes = (
            "ABCD"
            if split == "dev" and paired_eval and lesson.guide != "none"
            else primary
        )
        if split != "dev":
            modes = primary = "D"
        if split == "dev":
            layouts_set = [(DEV + i, m) for i in range(layouts) for m in (False, True)]
        else:
            start, count = (BLIND, 100) if split == "blind" else (PLATFORM, 20)
            layouts_set = [(start + i, False) for i in range(count)]
        groups = {}
        for mode in modes:
            specs = [(lesson, case, s, m, mode, split) for s, m in layouts_set]
            rows = trials(model, specs, options, experiment, out, pool=pool)
            all_rows.extend(rows)
            groups[mode] = summarize(rows)
        passed = (
            split != "platform"
            and passes(groups[primary], case, split == "blind")
            and options["max_steps"] == 600
        )
        summaries[case] = dict(
            primary=primary, passed=passed, groups=groups, **paired(groups)
        )
    result = {
        "lesson": lesson.name,
        "split": split,
        "passed": all(r["passed"] for r in summaries.values()),
        "cases": summaries,
        "rows": all_rows,
    }
    if out:
        write(out / "report.json", result)
    return result


def main(argv=None):
    parser = argparse.ArgumentParser(
        description="Evaluate a velocity checkpoint. No optimizer or checkpoint selection."
    )
    parser.add_argument("weights", type=Path)
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--lesson", default="09")
    parser.add_argument(
        "--split", choices=["dev", "blind", "platform", "final"], default="dev"
    )
    parser.add_argument("--layouts", type=int, default=20)
    parser.add_argument("--max-steps", type=int, default=600)
    parser.add_argument("--device", default="cpu")
    parser.add_argument("--workers", type=int, default=4)
    parser.add_argument("--primary-only", action="store_true")
    args = parser.parse_args(argv)
    if not 1 <= args.layouts <= 10000 or args.max_steps < 1 or args.workers < 0:
        parser.error("invalid sample count")
    if args.out.exists() and any(args.out.iterdir()):
        parser.error("use a fresh output directory")
    configure(17, 1)
    model, state = policy_load(args.weights, args.device)
    if model.acceleration:
        parser.error("速度评估不能使用加速度检查点")
    options = {
        "ego": 40 if model.velocity40 else 34,
        "max_steps": args.max_steps,
        "reward": state.get("reward_version", "base"),
        "intervention_cost": state.get("args", {}).get("intervention_cost", 0.0),
    }
    with VectorEnv.evaluation(min(16, args.workers)) as pool:
        run_splits(args, model, options, pool)


def run_splits(args, model, options, pool):
    for split in ["blind", "platform"] if args.split == "final" else [args.split]:
        lesson = LESSONS[index_of(args.lesson if split == "dev" else "18")]
        result = evaluate(
            model,
            lesson,
            options,
            args.layouts,
            out=args.out / split,
            split=split,
            paired_eval=not args.primary_only,
            pool=pool,
        )
        for case, detail in result["cases"].items():
            print(
                split,
                case,
                detail["primary"],
                detail["groups"][detail["primary"]],
                detail["gaps"],
                flush=True,
            )
        print(
            "passed",
            result["passed"] if split != "platform" else "compatibility only",
            flush=True,
        )


if __name__ == "__main__":
    main()
