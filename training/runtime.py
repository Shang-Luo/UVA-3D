"""Shared CPU/GPU, checkpoint and durable metric utilities for training only."""

import csv
import json
import os
import random
import sys
import tempfile
from pathlib import Path

import numpy as np
import torch
from tqdm import tqdm


def configure(seed: int, threads: int):
    torch.set_num_threads(threads)
    random.seed(seed)
    np.random.seed(seed % 2**32)
    torch.manual_seed(seed)


def tensor_obs(obs, device):
    return {k: torch.as_tensor(v, device=device) for k, v in obs.items()}


def save(path, state):
    """Replace only after a complete checkpoint has been written on this volume."""
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as f:
        tmp = Path(f.name)
    try:
        torch.save(state, tmp)
        os.replace(tmp, path)
    finally:
        tmp.unlink(missing_ok=True)


def save_intermediate(directory, state, keep):
    """Thin the densest gaps online; the curriculum's end step is unknown."""
    if not keep:
        return
    folder = Path(directory) / "intermediate"
    step = state["steps"]
    files = {
        int(p.stem[5:]): p for p in folder.glob("step-*.pt") if p.stem[5:].isdigit()
    }
    target = folder / f"step-{step:09d}.pt"
    save(target, state)
    files[step] = target
    steps = sorted(files)
    while len(steps) > keep:
        # Preserve both ends if possible. For a single slot keep the latest.
        i = (
            0
            if keep == 1
            else min(
                range(1, len(steps) - 1),
                key=lambda j: steps[j + 1] - steps[j - 1],
            )
        )
        files[steps.pop(i)].unlink()


def policy_load(path, device="cpu"):
    from .adapter import ACTION_SPACE
    from .model import Policy

    checkpoint = torch.load(path, map_location="cpu", weights_only=True)
    if checkpoint.get("action_space") != ACTION_SPACE:
        raise ValueError("需要加速度版检查点，旧速度模型不可用于续训或评测")
    if checkpoint["kind"] == "attention":
        from .attention import AttentionPolicy

        policy = AttentionPolicy(**checkpoint["attention_config"])
    else:
        policy = Policy(checkpoint["kind"])
    policy.load_state_dict(checkpoint["model"])
    return policy.to(device).eval(), checkpoint


class Logger:
    """Append one complete row per update. Flush logs even when stdout is redirected."""

    def __init__(self, directory):
        path = Path(directory)
        path.mkdir(parents=True, exist_ok=True)
        self.csv = (path / "metrics.csv").open("a+", encoding="utf-8", newline="")
        self.csv.seek(0)
        self.fields = next(csv.reader(self.csv), None)
        self.csv.seek(0, os.SEEK_END)
        self.json = (path / "metrics.jsonl").open("a", encoding="utf-8")
        self.text = (path / "train.log").open("a", encoding="utf-8")

    def message(self, msg):
        with tqdm.external_write_mode(file=sys.stdout):
            print(msg, flush=True)
        print(msg, file=self.text, flush=True)

    def log(self, row):
        row = {
            k: v.item() if isinstance(v, (np.generic, torch.Tensor)) else v
            for k, v in row.items()
        }
        line = json.dumps(row, ensure_ascii=False, allow_nan=False)
        if self.fields is None:
            self.fields = list(row)
            csv.writer(self.csv).writerow(self.fields)
        csv.DictWriter(self.csv, self.fields).writerow(row)
        self.csv.flush()
        print(line, file=self.json, flush=True)
        self.message(
            " ".join(
                f"{k}={v:.6g}" if isinstance(v, float) else f"{k}={v}"
                for k, v in row.items()
                if v is not None
            )
        )

    def close(self):
        for f in (self.csv, self.json, self.text):
            f.close()

    def __enter__(self):
        return self

    def __exit__(self, *args):
        self.close()
