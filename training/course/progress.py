"""Curriculum admission is independent of the return and checkpoint ranking."""

from dataclasses import dataclass, field

from .assessment import score
from .schedule import LESSONS


@dataclass
class State:
    index: int = 0
    steps: int = 0
    updates: int = 0
    next_eval: int = 40960
    consecutive: int = 0
    retention: dict = field(default_factory=dict)
    drops: dict = field(default_factory=dict)
    review: bool = False
    best: dict = field(default_factory=dict)
    progress: tuple = (-1.0, -1.0)
    stale: int = 0
    completed: bool = False

    @property
    def lesson(self):
        return LESSONS[self.index]

    def observe(self, report, anchors, eligible):
        """Return the names of snapshots improved by this *one* policy."""
        lesson = self.lesson
        cases = list(report["cases"].values())
        snapshots = []
        primary = [c["groups"][c["primary"]] for c in cases]
        rates = (min(s["crossed"] for s in primary), min(s["success"] for s in primary))
        if any(a > b for a, b in zip(rates, self.progress)):
            self.stale = 0
        else:
            self.stale += 1
        self.progress = tuple(max(a, b) for a, b in zip(rates, self.progress))
        for mode, label in [("B", "guided"), ("D", "autonomous")]:
            if not all(mode in c["groups"] for c in cases):
                continue
            group = [c["groups"][mode] for c in cases]
            rows = [r for r in report["rows"] if r["mode"] == mode]
            if not rows or any(
                bool(r["helpers"]) != (mode == "B") or r["modified"] for r in rows
            ):
                continue
            if eligible and all(score(s) for s in group):
                # For the mixed exam every class has to qualify, then rank
                # the weakest class before the cross-class mean.
                rank = (
                    min(s["weakest"] for s in group),
                    sum(s["success"] for s in group) / len(group),
                    -max(s["collision"] for s in group),
                    -max(s["median"] for s in group),
                )
                if label not in self.best or rank > self.best[label]:
                    self.best[label] = rank
                    snapshots.append("best-" + label)
        if (not eligible or not rates[1]) and rates > self.best.get(
            "diagnostic", (-1, -1)
        ):
            self.best["diagnostic"] = rates
            snapshots.append("diagnostic")
        for key, rate in anchors.items():
            self.drops[key] = (
                self.drops.get(key, 0) + 1
                if rate < self.retention[key] - 0.10 - 1.0e-9
                else 0
            )
        self.review = any(n >= 2 for n in self.drops.values())
        ok = eligible and report["passed"] and not self.review
        self.consecutive = self.consecutive + 1 if ok else 0
        if self.consecutive >= 2 and lesson.name in ("00", "09"):
            self.retention[lesson.name] = rates[1]
        return snapshots

    def promote(self, interval):
        if self.consecutive < 2 or self.review:
            raise ValueError("promotion not earned")
        if self.index + 1 == len(LESSONS):
            self.completed = True
            return
        self.index += 1
        self.next_eval = self.steps + interval
        self.consecutive = self.stale = 0
        self.progress = (-1.0, -1.0)
        self.best = {}
