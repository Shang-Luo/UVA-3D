"""Replay export should work without Torch, graphics, or a web service."""

import io
import json
import tempfile
import unittest
from contextlib import redirect_stdout
from pathlib import Path

import numpy as np

from training.replay import main, save_replay


def payload(path):
    html = path.read_text(encoding="utf-8")
    return json.loads(html.split('type="application/json">')[1].split("</script>")[0])


class ReplayTests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.path = Path(tmp.name) / "test.html"
        self.trace = {
            "scene": {"waypoints": [[2, 0, 3]]},
            "positions": [[[0, 0, 3]], [[0.1, 0, 3]]],
        }

    def test_training_trace_defaults_and_rotated_extent(self):
        self.trace["scene"]["obstacles"] = [
            {
                "kind": "box",
                "x": 2,
                "y": 1,
                "z": 1,
                "w": 4,
                "d": 2,
                "h": 3,
                "rotation": [90, 0, 0],
            },
            {
                "kind": "column",
                "x": 1,
                "y": 0,
                "z": 2,
                "w": 2,
                "d": 2,
                "h": 5,
                "rotation": [0, 90, 0],
            },
        ]
        save_replay(self.trace, self.path)
        data = payload(self.path)
        self.assertEqual(data["times"], [0, 0.1])
        self.assertEqual(data["routes"], [self.trace["scene"]["waypoints"]])
        for obj, extent, base in zip(data["obstacles"], [[4, 3, 2], [5, 2, 2]], [1, 2]):
            np.testing.assert_allclose(np.ptp(obj, axis=0), extent)
            self.assertEqual(np.min(obj, axis=0)[2], base)

    def test_evaluation_cli_preserves_labels_as_inert_json(self):
        self.trace.update(
            stage="scripted",
            times=[0.0, 0.085],
            routes=[[{"position": [2, 0, 0], "kind": "land", "radius": 0.5}]],
            reason=[["</script><script>alert(1)</script>"]],
            executed=[[[1, 0, 0]]],
        )
        source = self.path.with_suffix(".json")
        source.write_text(json.dumps(self.trace), encoding="utf-8")
        with redirect_stdout(io.StringIO()):
            main([str(source)])
        self.assertNotIn("<script>alert", self.path.read_text(encoding="utf-8"))
        stored = payload(self.path)
        for key in self.trace.keys() - {"scene"}:
            self.assertEqual(stored[key], self.trace[key])

    def test_reject_missing_samples_and_misaligned_clocks(self):
        for invalid in (
            {"positions": []},
            {"positions": [[[0, 1, float("nan")]]]},
            {"times": [0.0]},
            {"times": [0.0, 0.0]},
        ):
            with self.assertRaises(ValueError):
                save_replay(self.trace | invalid, self.path)
        self.assertFalse(self.path.exists())
