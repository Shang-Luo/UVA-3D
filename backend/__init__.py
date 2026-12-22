"""Shared paths for the simulator, model library and test mode."""

from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ALGORITHMS = ROOT / "algorithms"
RUNS = ROOT / "runs"
