"""Frozen teacher labelling of complete teacher- or student-driven episodes."""

import hashlib
import json
from concurrent.futures import ProcessPoolExecutor
from multiprocessing import get_context
from pathlib import Path
from time import monotonic

import numpy as np
import torch

from .env import Env
from .model import project
from .runtime import Logger, configure, policy_load, tensor_obs

LABELS = ("mu", "log_std", "value", "risk_logit", "z_lidar", "h_seq")
SCHEMA = 1


def checkpoint_id(path):
    return hashlib.sha256(Path(path).read_bytes()).hexdigest()


def _load(path, kind, device):
    policy, state = policy_load(path, device)
    if policy.kind != kind:
        raise ValueError(f"Expected a {kind} policy in {path}")
    return policy.requires_grad_(False), state


@torch.inference_mode()
def _sample(task, teacher, student, device):
    directory, meta = task
    seed = meta["seed"]
    env = Env(stage=meta["stage"], **meta["simulation"])
    obs = env.reset(seed)
    n = len(env.ids)
    h_teacher = h_student = None
    frames = []
    while True:
        frame = {
            **obs,
            "previous": env.previous.copy(),
            "time": np.full(n, env.time, np.float32),
            "step": np.full(n, env.steps, np.int32),
            "reset": np.full(n, env.steps == 0),
        }
        inputs = tensor_obs({k: v[:, None] for k, v in obs.items()}, device)
        labels = teacher(inputs, h_teacher)
        h_teacher = labels["h_next"]
        actor = labels
        if student is not None:
            actor = student(inputs, h_student)
            h_student = actor["h_next"]

        # The student's actual command history is in both policies' next obs.
        action = project(actor["mu"][:, 0]).cpu().numpy()
        obs, _, terminated, truncated, info = env.step(action)
        for key in LABELS:
            frame[key] = labels[key][:, 0].cpu().numpy().reshape(n, -1)
        for key in ("switched", "valid", "command", "executed", "reason"):
            frame[key] = np.asarray(info[key]).copy()
        frame.update(
            action=action,
            terminated=np.full(n, terminated, bool),
            truncated=np.full(n, truncated, bool),
        )
        frames.append(frame)
        if terminated or truncated:
            break

    arrays = {k: np.stack([step[k] for step in frames], axis=1) for k in frames[0]}
    name = f"episode-{seed}.npz"
    # One shard per episode. No Python objects or pickle are needed to read it.
    with (directory / (name + ".tmp")).open("wb") as stream:
        np.savez_compressed(
            stream,
            schema_version=SCHEMA,
            metadata=json.dumps(meta),
            episode_id=seed,
            drone_id=np.asarray(env.ids),
            **arrays,
        )
    (directory / (name + ".tmp")).replace(directory / name)
    return {
        "file": name,
        "seed": seed,
        "stage": meta["stage"],
        "split": meta["split"],
        "steps": len(frames),
        "success": bool(info["success"]),
        "collision": info["collision"],
        "interrupted": bool(info["interrupted"]),
        "timeout": bool(info["timeout"]),
        "interventions": int(np.count_nonzero(arrays["reason"] != "")),
        "emergency_brake": bool((arrays["reason"] == "emergency_brake").any()),
        "lost_lock": bool(((arrays["beacon"][..., 6] == 0) & arrays["valid"]).any()),
    }


def _init_worker(teacher, student, device, threads, seed):
    # A spawned collector owns its policy instances for its whole lifetime.
    global _policies
    configure(seed, threads)
    _policies = (
        _load(teacher, "teacher", device)[0],
        _load(student, "student", device)[0] if student else None,
        device,
    )


def _worker(task):
    return _sample(task, *_policies)


def _records(args, tasks, teacher, student_path):
    if args.workers == 1:
        student = (
            _load(student_path, "student", args.device)[0] if student_path else None
        )
        for task in tasks:
            yield _sample(task, teacher, student, args.device)
    else:
        with ProcessPoolExecutor(
            max_workers=min(args.workers, args.episodes),
            mp_context=get_context("spawn"),
            initializer=_init_worker,
            initargs=(args.teacher, student_path, args.device, args.threads, args.seed),
        ) as pool:
            yield from pool.map(_worker, tasks)


def collect(args, directory, seed, student_path=None):
    """Offline splits hold out whole episodes. All closed-loop shards are train-only."""
    if directory.exists() and any(directory.iterdir()):
        raise ValueError(f"Choose an empty collection directory: {directory}")
    directory.mkdir(parents=True, exist_ok=True)
    teacher, state = _load(args.teacher, "teacher", args.device)
    meta = {
        "schema_version": SCHEMA,
        "teacher_sha256": checkpoint_id(args.teacher),
        "student_sha256": checkpoint_id(student_path) if student_path else None,
        "risk_ok": bool(state.get("risk_ok", False)),
        "features": "body FLU",
        "normalization_version": 1,
        "time": "simulation seconds before action; switched and done after action",
        "lidar_range_m": 60,
        "velocity": "previous,command,executed ENU m/s; action normalized FLU",
        "simulation": {
            "max_steps": args.max_steps,
            "delay": args.delay,
            "drop": args.drop,
            "blackout": args.blackout,
        },
    }
    held_out = set()
    if student_path is None:
        if args.episodes < 2:
            raise ValueError(
                "Collect at least two episodes for a held-out validation split"
            )
        rng = np.random.default_rng(seed)
        held_out = set(rng.permutation(args.episodes)[: max(1, args.episodes // 10)])
    tasks = [
        (
            directory,
            dict(
                meta,
                seed=seed + i,
                stage=args.stage[i % len(args.stage)],
                split="validation" if i in held_out else "train",
            ),
        )
        for i in range(args.episodes)
    ]
    records = []
    with Logger(directory) as log:
        started = monotonic()
        total_steps = 0
        for record in _records(args, tasks, teacher, student_path):
            records.append(record)
            total_steps += record["steps"]
            elapsed = monotonic() - started
            log.log(
                {
                    **record,
                    "elapsed_s": elapsed,
                    "env_steps_per_second": total_steps / elapsed,
                }
            )
        if student_path is None:
            coverage = {
                "1000 episodes": len(records) >= 1000,
                "success": any(r["success"] for r in records),
                "failure": any(not r["success"] for r in records),
                "emergency brake": any(r["emergency_brake"] for r in records),
                "loss of lock": any(r["lost_lock"] for r in records),
            }
            missing = [name for name, ok in coverage.items() if not ok]
            if missing:
                log.message("Incomplete offline coverage: " + ", ".join(missing))
    manifest = {**meta, "episodes": records}
    (directory / "manifest.json").write_text(
        json.dumps(manifest, indent=2), encoding="utf-8"
    )
    return [directory / row["file"] for row in records]


def dataset(directory):
    manifest = json.loads((directory / "manifest.json").read_text(encoding="utf-8"))
    if manifest["schema_version"] != SCHEMA or manifest["student_sha256"] is not None:
        raise ValueError("Expected offline teacher trajectories of the current schema")
    train, validation = [], []
    for row in manifest["episodes"]:
        split = validation if row["split"] == "validation" else train
        split.append(directory / row["file"])
    return manifest, train, validation
