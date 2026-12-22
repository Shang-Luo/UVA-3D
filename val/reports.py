"""Atomic validation snapshots and recovery from completed, numbered replays."""

import json
import logging
from contextlib import suppress
from time import sleep
from uuid import uuid4

LOG = logging.getLogger("uvicorn.error")
BACKUP = "report.pending.json"
RETRIES = (0.025, 0.05, 0.1, 0.2, 0.4)


def busy(error):
    # Windows can report access denied, a sharing violation or a lock violation.
    return isinstance(error, PermissionError) or getattr(error, "winerror", None) in (
        5,
        32,
        33,
    )


def store(path, data, *, retry=True):
    """Close a unique sibling before publishing. Never truncate a live file."""
    text = json.dumps(data, ensure_ascii=False, allow_nan=False, separators=(",", ":"))
    tmp = path.with_name(f".{path.stem}.{uuid4().hex}.tmp")
    try:
        tmp.write_text(text, encoding="utf-8")
        for attempt in range(len(RETRIES) + 1):
            try:
                tmp.replace(path)
                return
            except OSError as exc:
                if not retry or not busy(exc) or attempt == len(RETRIES):
                    raise
                sleep(RETRIES[attempt])
    except OSError:
        with suppress(OSError):
            tmp.unlink()
        raise


def save_report(folder, report):
    """The per-run lock serializes writers. Keep evaluating if the report is busy."""
    backup = folder / BACKUP
    pending = backup.exists()
    try:
        # Probe once per result while locked. Give the last update a full retry.
        store(
            folder / "report.json",
            report,
            retry=not pending or len(report["rows"]) == report["total"],
        )
    except OSError as exc:
        if not busy(exc):
            raise
        store(backup, report)
        if not pending:
            LOG.warning("验证报告暂时无法替换，已改存 %s", backup)
        return False
    if pending:
        with suppress(OSError):
            backup.unlink()
    return True


def read_report(folder):
    """Close file handles before the HTTP transfer, including slow downloads."""
    best = None
    # A writer promotes the primary before removing the backup. Read in this
    # order to avoid missing both copies of the latest report during promotion.
    for name in (BACKUP, "report.json"):
        path = folder / name
        try:
            if path.resolve() != path:
                continue
            data = json.loads(path.read_text(encoding="utf-8"))
        except (OSError, ValueError):
            continue
        if (
            not isinstance(data, dict)
            or data.get("id") != folder.name
            or not isinstance(data.get("rows"), list)
        ):
            continue
        # A backup can outlive promotion if Windows also denied its deletion.
        if best is None or len(data["rows"]) >= len(best["rows"]):
            best = data
    if best is None:
        raise ValueError("无法读取原批次报告，请检查验证目录和文件权限")
    return best


def recover(folder, report, jobs):
    """Use original plan indices. Parallel jobs can finish out of order."""
    if folder.resolve() != folder or not folder.is_dir():
        raise ValueError("原验证批次不存在")
    saved = read_report(folder)
    cfg = report["config"]
    model = report["algorithm"]
    fields = ("scope", "safety", "rate_limit", "seed", "seconds", "count")
    if (
        saved["total"] != len(jobs)
        or any(saved["config"].get(k) != cfg[k] for k in fields)
        or any(saved["algorithm"].get(k) != model[k] for k in ("kind", "sha256"))
    ):
        raise ValueError("原批次的算法或验证参数不匹配，请恢复原设置后继续")

    known = {row["index"]: row for row in saved["rows"]}
    rows = []
    for index, (case, seed) in enumerate(jobs):
        path = folder / f"{index}.json"
        if path.resolve() != path:
            raise ValueError("回放文件路径无效")
        if not path.is_file():
            continue
        row = known.get(index)
        if row is None:
            # Old servers wrote the replay before replacing report.json. A
            # failure in between can leave more finished trials than reported.
            trace = json.loads(path.read_text(encoding="utf-8"))
            if (
                trace["algorithm"]["sha256"] != model["sha256"]
                or trace["safety"] != cfg["safety"]
                or trace["rate_limit"] != cfg["rate_limit"]
            ):
                raise ValueError("已保存回放与原批次不匹配")
            row = {**trace["stats"], "index": index, "run": report["id"]}
        if (row["case"], row["seed"], row["run"]) != (case, seed, report["id"]):
            raise ValueError("已保存回放与当前题库或种子不匹配")
        rows.append(row)
    return rows
