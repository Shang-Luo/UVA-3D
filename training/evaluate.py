"""Paired held-out trials, optional spectator traces and batch-one timing."""

import argparse
import json
import math
import re
import sys
from collections import defaultdict
from multiprocessing import get_context
from pathlib import Path
from statistics import median
from time import perf_counter_ns

import numpy as np
import torch
from tqdm import tqdm

from .env import STAGES, Env
from .losses import risk_targets
from .model import project
from .runtime import configure, policy_load, tensor_obs


def _act(model, obs, hidden, device):
    if model is None:
        # Compensate for the 2:1 horizontal/vertical speed limits so that
        # the physical velocity points at the beacon, even on steep climbs.
        beacon = obs["beacon"]
        direction = beacon[:, :3] * beacon[:, 6:7]
        direction[:, 2] *= 2
        scale = np.maximum(
            np.linalg.norm(direction[:, :2], axis=1), np.abs(direction[:, 2])
        )
        return direction / np.maximum(scale[:, None], 1e-6), None, None
    out = model(tensor_obs({k: v[:, None] for k, v in obs.items()}, device), hidden)
    return (
        project(out["mu"][:, 0]).cpu().numpy(),
        out["h_next"],
        out["risk_logit"][:, 0],
    )


def _risk(logits, valid, finished, collided):
    """Pool sufficient statistics, since episode lengths and label counts differ."""
    if not logits:
        return {"risk_n": 0, "risk_positives": 0, "risk_nll": 0.0}
    scores = torch.stack(logits, dim=1).cpu()
    # A landed or finished aircraft can be hit by a peer later. Such a
    # collision must not propagate back to its already completed trajectory.
    done = torch.as_tensor(np.stack(finished, axis=1))
    done[:, -1] = True
    hit = torch.zeros_like(done)
    hit[:, -1] = torch.as_tensor(collided)
    labels, mask = risk_targets(hit, done)
    mask &= torch.as_tensor(np.stack(valid, axis=1))
    loss = torch.nn.functional.binary_cross_entropy_with_logits(
        scores[mask], labels[mask], reduction="sum"
    )
    return {
        "risk_n": int(mask.sum()),
        "risk_positives": int(labels[mask].sum()),
        "risk_nll": float(loss),
    }


def _episode(env, model, seed, device, trace=None):
    obs = env.reset(seed)
    if trace is not None:
        trace.update(
            seed=seed,
            scene=env.engine.cfg.model_dump(mode="json"),
            routes=[
                [w.model_dump(mode="json") for w in m.waypoints]
                for m in env.engine.missions
            ],
            times=[0.0],
            positions=[env.engine.pos.tolist()],
            executed=[],
            reason=[],
        )
    hidden = None
    logits, valid, finished = [], [], []
    steps = interventions = 0
    total = 0.0
    stationary = np.zeros(len(obs["beacon"]), int)
    stopped = False
    while True:
        actions, hidden, risk = _act(model, obs, hidden, device)
        obs, reward, terminated, truncated, info = env.step(actions)
        total += float(reward.sum())
        manual = info["valid"]
        steps += int(manual.sum())
        interventions += sum(
            bool(reason) and bool(v)
            for reason, v in zip(info["reason"], manual, strict=True)
        )
        stationary = np.where(
            manual & (np.linalg.norm(info["executed"], axis=1) < 0.05),
            stationary + 1,
            0,
        )
        stopped |= bool((stationary > 20).any())
        if risk is not None:
            logits.append(risk)
            valid.append(manual.copy())
            finished.append(info["finished"])
        if trace is not None:
            trace["times"].append(float(info["time"]))
            trace["positions"].append(env.engine.pos.tolist())
            trace["executed"].append(info["executed"].tolist())
            trace["reason"].append(info["reason"])
        if terminated or truncated:
            break
    outcome = {
        "success": bool(info["success"]),
        "collision": info["collision"],
        "blocked": bool(info["blocked"]),
        "interrupted": bool(info["interrupted"]),
        "timeout": bool(info["timeout"]),
    }
    if trace is not None:
        trace.update(outcome)
    return dict(
        seed=seed,
        **outcome,
        time=float(info["time"]),
        reward=total,
        steps=steps,
        interventions=interventions,
        stopped=stopped,
        **_risk(logits, valid, finished, info["collided"]),
    )


def _summary(rows):
    n = len(rows)
    if not n:
        raise ValueError("Need at least one evaluation episode")
    successes = [r["time"] for r in rows if r["success"]]
    count = sum(r["risk_n"] for r in rows)
    pos = sum(r["risk_positives"] for r in rows)
    bce = prior = None
    if count:
        bce = sum(r["risk_nll"] for r in rows) / count
        prior = -sum(p * math.log(p) for p in (pos / count, 1 - pos / count) if p)
    return {
        "episodes": n,
        "success_rate": len(successes) / n,
        "collision_rate": sum(bool(r["collision"]) for r in rows) / n,
        "obstacle_collision_rate": sum(r["collision"] == "obstacle" for r in rows) / n,
        "peer_collision_rate": sum(r["collision"] == "peer" for r in rows) / n,
        "blocked_rate": sum(r["blocked"] for r in rows) / n,
        "interrupted_rate": sum(r["interrupted"] for r in rows) / n,
        "timeout_rate": sum(r["timeout"] for r in rows) / n,
        "median_success_time": median(successes) if successes else None,
        "mean_return": sum(r["reward"] for r in rows) / n,
        "interventions_per_1000": 1000
        * sum(r["interventions"] for r in rows)
        / max(1, sum(r["steps"] for r in rows)),
        "stop_rate": sum(r["stopped"] for r in rows) / n,
        "risk_samples": count,
        "risk_positives": pos,
        "risk_bce": bce,
        "prior_bce": prior,
        "risk_ok": 0 < pos < count and bce < prior,
    }


@torch.inference_mode()
def _trials(model, env, episodes, seed, device, trace=None, log=None, progress=False):
    if model is not None:
        was_training = model.training
        model.eval()
    rows = []
    try:
        for i in tqdm(
            range(episodes), desc="Validation", unit="ep", leave=False,
            disable=not progress, dynamic_ncols=True,
        ):
            row = _episode(env, model, seed + i, device, trace if i == 0 else None)
            if log is not None:
                log(row)
            rows.append(row)
    finally:
        if model is not None:
            model.train(was_training)
    return rows


def evaluate(
    model,
    stage,
    episodes,
    seed,
    max_steps=600,
    device="cpu",
    delay=0,
    drop=0.0,
    blackout=0.0,
    progress=False,
    experiment_d=False,
):
    """Validate deterministically. Do not disturb the learner's recurrent state or mode."""
    env = Env(
        stage=stage, max_steps=max_steps, delay=delay, drop=drop, blackout=blackout,
        experiment_d=experiment_d,
    )
    return _summary(_trials(model, env, episodes, seed, device, progress=progress))


def _by_map(rows):
    groups = defaultdict(list)
    for row in rows:
        groups[row["seed"]].append((row["success"], bool(row["collision"])))
    return {seed: np.mean(values, axis=0) for seed, values in groups.items()}


def _paired(reference, candidate, seed, samples=5000):
    """Resample whole maps, keeping all policies and training seeds paired."""
    ref, cand = _by_map(reference), _by_map(candidate)
    if not ref or ref.keys() != cand.keys():
        raise ValueError("Policies must be evaluated on the same nonempty set of maps")
    delta = np.array([cand[k] - ref[k] for k in sorted(ref)])
    rng = np.random.default_rng(seed)
    bootstrap = np.empty((samples, 2))
    for start in range(0, samples, 128):
        chunk = bootstrap[start : start + 128]
        indices = rng.integers(len(delta), size=(len(chunk), len(delta)))
        chunk[:] = delta[indices].mean(axis=1)
    low, high = np.quantile(bootstrap, [0.025, 0.975], axis=0)
    mean = delta.mean(axis=0)
    success, collision = np.mean(list(ref.values()), axis=0)
    if success < 0.90 or collision > 0.05:
        status = "reference_below_gate"
    elif len(delta) < 2:
        status = "insufficient"
    elif high[0] < -0.02 or low[1] > 0.01:
        status = "outside_bounds"
    elif low[0] < -0.02 or high[1] > 0.01:
        status = "insufficient"
    else:
        status = "within_bounds"
    return {
        "maps": len(ref),
        "bootstrap_samples": samples,
        "task_status": status,
        "success_delta": float(mean[0]),
        "success_ci95": [float(low[0]), float(high[0])],
        "collision_delta": float(mean[1]),
        "collision_ci95": [float(low[1]), float(high[1])],
    }


def _load(path, device):
    if path == "direct":
        return None, "direct"
    policy, checkpoint = policy_load(path, device)
    return policy, checkpoint["kind"]


def _peak_rss():
    # On Linux ru_maxrss can retain the parent's high-water mark across exec.
    if sys.platform == "linux":
        try:
            for line in Path("/proc/self/status").read_text().splitlines():
                if line.startswith("VmHWM:"):
                    return int(line.split()[1]) * 1024
        except OSError:
            pass
    try:
        import resource

        peak = resource.getrusage(resource.RUSAGE_SELF).ru_maxrss
        return peak if sys.platform == "darwin" else peak * 1024
    except ImportError:
        return None


@torch.inference_mode()
def _benchmark(path, device, seed, threads, warmup, repeats):
    """Fresh process per checkpoint. Time packet adaptation through safety, excluding physics."""
    from backend.engine import CONTROL_TICKS
    from backend.model import HZ

    from .adapter import Adapter
    from .curriculum import make_engine
    from .safety import enforce

    configure(seed, threads)
    model, _ = _load(path, device)
    engine = make_engine("gate", seed)
    adapter = Adapter()
    previous = np.zeros(3, np.float32)
    hidden = None
    elapsed = []
    inference = []
    cuda = torch.device(device).type == "cuda"
    if cuda:
        torch.cuda.reset_peak_memory_stats(device)
    for i in range(warmup + repeats):
        # Hover for exactly one control interval. This gives every policy the
        # same stream of genuine 200 Hz sensor history, independent of speed.
        engine.control({})
        for _ in range(CONTROL_TICKS):
            engine.advance()
        packet = engine.control_state()["drones"][0]
        now = engine.tick / HZ
        packet["beacon"]["time"] = now
        start = perf_counter_ns()
        state = adapter.observe(packet, now, previous)
        obs = {k: v[None] for k, v in state.features.items()}
        ready = perf_counter_ns()
        actions, hidden, _ = _act(model, obs, hidden, device)
        # _act has copied the action back to the CPU before returning.
        inferred = perf_counter_ns()
        _, previous, _, _ = enforce(actions[0], state, previous)
        end = perf_counter_ns()
        if i >= warmup:
            elapsed.append((end - start) * 1e-6)
            inference.append((inferred - ready) * 1e-6)
    p95 = float(np.percentile(elapsed, 95))
    return {
        "parameters": sum(p.numel() for p in model.parameters())
        if model is not None
        else 0,
        "process_peak_rss_bytes": _peak_rss(),
        "cuda_peak_bytes": torch.cuda.max_memory_allocated(device) if cuda else None,
        "p50_ms": median(elapsed),
        "p95_ms": p95,
        "p95_ok": p95 < 50,
        "inference_p50_ms": median(inference),
    }


def _args(argv):
    p = argparse.ArgumentParser(
        description=__doc__, formatter_class=argparse.ArgumentDefaultsHelpFormatter
    )
    p.add_argument(
        "--experiment-d",
        action="store_true",
        help="evaluate every policy under the same D simulator rules from forest onward",
    )
    p.add_argument(
        "--policy",
        action="append",
        metavar="LABEL=PATH",
        help="first label is the reference, repeat a label for multiple runs, use direct=direct for the baseline",
    )
    p.add_argument(
        "--stage", choices=STAGES, action="append", help="repeat for multiple groups"
    )
    p.add_argument(
        "--episodes", type=int, default=200, help="fixed maps per stage per run"
    )
    p.add_argument("--seed", type=int, default=9000000, help="first held-out map seed")
    p.add_argument("--max-steps", type=int, default=600)
    p.add_argument("--delay", type=int, default=0)
    p.add_argument("--drop", type=float, default=0.0)
    p.add_argument("--blackout", type=float, default=0.0)
    p.add_argument("--device", default="cpu", help="cpu, cuda, cuda:0 or mps")
    p.add_argument("--threads", type=int, default=1)
    p.add_argument("--out", type=Path, default=Path("training/runs/eval"))
    p.add_argument(
        "--trace",
        action="store_true",
        help="write the first trajectory per stage and run",
    )
    p.add_argument(
        "--benchmark",
        action="store_true",
        help="also measure batch-one costs in isolated processes",
    )
    p.add_argument("--warmup", type=int, default=100)
    p.add_argument("--repeats", type=int, default=1000)
    a = p.parse_args(argv)
    if (
        min(a.episodes, a.max_steps, a.threads, a.repeats) <= 0
        or min(a.seed, a.delay, a.warmup) < 0
    ):
        p.error(
            "episodes, max-steps, threads and repeats must be positive, seed, delay and warmup nonnegative"
        )
    if not (0 <= a.drop <= 1 and 0 <= a.blackout <= 1):
        p.error("drop and blackout must be probabilities")
    groups = {}
    for item in a.policy or ["direct=direct"]:
        label, _, path = item.partition("=")
        if not re.fullmatch(r"[\w-]+", label) or not path:
            p.error("use --policy LABEL=PATH with a short alphanumeric label")
        groups.setdefault(label, []).append(path)
    a.policy = groups
    a.stage = list(dict.fromkeys(a.stage or ["empty"]))
    return a


def _costs(args):
    costs = {}
    with get_context("spawn").Pool(1, maxtasksperchild=1) as pool:
        for label, paths in args.policy.items():
            runs = [
                pool.apply(
                    _benchmark,
                    (
                        path,
                        args.device,
                        args.seed,
                        args.threads,
                        args.warmup,
                        args.repeats,
                    ),
                )
                for path in paths
            ]
            speed = median(run["inference_p50_ms"] for run in runs)
            if not costs:
                baseline = speed
            costs[label] = {
                "runs": runs,
                "inference_ratio": speed / baseline,
                "ratio_ok": speed <= baseline * 0.7 if costs else None,
            }
    return costs


def _run(args, stream, stage, label, run, path):
    model, kind = _load(path, args.device)
    meta = {
        "stage": stage,
        "policy": label,
        "run": run,
        "checkpoint": path,
        "kind": kind,
    }

    def log(row):
        print(
            json.dumps({**meta, **row}, ensure_ascii=False, allow_nan=False),
            file=stream,
            flush=True,
        )

    trace = dict(meta) if args.trace else None
    env = Env(
        stage=stage,
        max_steps=args.max_steps,
        delay=args.delay,
        drop=args.drop,
        blackout=args.blackout,
        experiment_d=args.experiment_d,
    )
    meta["unshielded"] = env.unshielded
    batch = _trials(model, env, args.episodes, args.seed, args.device, trace, log)
    if trace is not None:
        target = args.out / "traces" / f"{stage}_{label}_{run}.json"
        target.write_text(json.dumps(trace, allow_nan=False), encoding="utf-8")
    return batch, dict(**meta, **_summary(batch))


def main(argv=None):
    args = _args(argv)
    configure(args.seed, args.threads)
    args.out.mkdir(exist_ok=True, parents=True)
    if args.trace:
        (args.out / "traces").mkdir(exist_ok=True)
    reference = next(iter(args.policy))
    report = {
        "config": {**vars(args), "out": str(args.out)},
        "reference": reference,
        "stages": {},
    }
    with (args.out / "episodes.jsonl").open("w", encoding="utf-8") as stream:
        for stage in args.stage:
            results = report["stages"][stage] = {}
            baseline = None
            for label, paths in args.policy.items():
                rows = []
                runs = []
                for run, path in enumerate(paths):
                    batch, metrics = _run(args, stream, stage, label, run, path)
                    rows.extend(batch)
                    runs.append(metrics)
                    print(
                        json.dumps(metrics, ensure_ascii=False, allow_nan=False),
                        flush=True,
                    )
                results[label] = dict(**_summary(rows), runs=runs)
                if baseline is None:
                    baseline = rows
                else:
                    results[label]["paired"] = _paired(baseline, rows, args.seed)
    if args.benchmark:
        report["benchmark"] = _costs(args)
    (args.out / "summary.json").write_text(
        json.dumps(report, ensure_ascii=False, indent=2, allow_nan=False) + "\n",
        encoding="utf-8",
    )
    print(args.out / "summary.json")


if __name__ == "__main__":
    main()
