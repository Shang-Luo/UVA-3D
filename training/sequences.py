"""Streaming padded sequences shared by distillation and behavior cloning."""

from itertools import islice

import numpy as np

from .adapter import OBS_KEYS


def _rows(paths, labels):
    """Stream aircraft histories; do not load a whole dataset into memory."""
    for path in paths:
        with np.load(path, allow_pickle=False) as shard:
            arrays = {k: shard[k] for k in (*OBS_KEYS, *labels, "valid", "reset")}
        for i in range(len(arrays["valid"])):
            yield {k: value[i] for k, value in arrays.items()}


def chunks(paths, size, length, labels):
    """Pad shorter rows only at the end. Each batch begins at an episode reset."""
    rows = _rows(paths, labels)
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
