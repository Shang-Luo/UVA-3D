import io
import json
import tempfile
import unittest
from contextlib import redirect_stdout
from pathlib import Path

import numpy as np
import torch

from training.evaluate import _act, _paired, _risk, _summary, evaluate, main
from training.model import Policy


class EvaluationTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        torch.set_num_threads(1)

    def test_direct_acceleration_and_beacon_lock(self):
        beacon = np.zeros((3, 8), np.float32)
        beacon[:, :3] = [[0.3, 0.4, 1.0], [0.3, 0.4, 0.1], [1, 0, 0]]
        beacon[:2, 6] = 1
        action, _, _ = _act(None, {"beacon": beacon}, None, "cpu")
        np.testing.assert_allclose(
            action,
            [
                [0.6 / np.sqrt(1.25), 0.8 / np.sqrt(1.25), 2 / np.sqrt(1.25)],
                [0.6, 0.8, 0.2],
                [0, 0, 0],
            ],
        )

    def test_risk_prior_is_pooled_and_tail_is_censored_per_drone(self):
        # Two agents, only the first collides. The second has just one
        # complete ten-frame horizon. Its remaining nine labels are unknown.
        logits = [torch.tensor([3.0, -3.0])] * 10
        valid = np.ones((10, 2), bool)
        valid[2, 0] = False
        stats = _risk(logits, valid, np.zeros_like(valid), [True, False])
        self.assertEqual((stats["risk_n"], stats["risk_positives"]), (10, 9))
        row = {
            "success": False,
            "collision": "ceiling",
            "interrupted": False,
            "blocked": False,
            "timeout": False,
            "reward": 0.0,
            "interventions": 2,
            "steps": 10,
            "stopped": True,
        }
        result = _summary([{**row, **stats}])
        self.assertTrue(result["risk_ok"])
        self.assertLess(result["risk_bce"], result["prior_bce"])
        self.assertEqual(result["interventions_per_1000"], 200)
        self.assertIsNone(result["median_success_time"])
        self.assertEqual(result["ceiling_collision_rate"], 1)
        self.assertFalse(_summary([{**row, **stats, "risk_nll": 10.0}])["risk_ok"])
        self.assertFalse(_summary([{**row, **stats, "risk_n": 9}])["risk_ok"])

    def test_late_collision_does_not_label_a_finished_trajectory(self):
        valid = np.ones((10, 1), bool)
        valid[-1] = False
        done = np.zeros_like(valid)
        done[-2:] = True
        stats = _risk([torch.tensor([3.0])] * 10, valid, done, [True])
        self.assertEqual(stats["risk_n"], 0)

    def test_paired_resampling_reuses_map_not_row_order(self):
        ref = [{"seed": i, "success": True, "collision": ""} for i in range(100)]
        candidate = [{**ref[0], "success": False, "collision": "ceiling"}, *ref[1:]]
        result = _paired(ref, candidate, 7)
        self.assertEqual(result, _paired(ref, list(reversed(candidate)) * 3, 7))
        self.assertAlmostEqual(result["success_delta"], -0.01)
        self.assertAlmostEqual(result["collision_delta"], 0.01)
        self.assertEqual(result["task_status"], "insufficient")
        self.assertEqual(_paired(ref, ref, 7)["task_status"], "within_bounds")
        failed = [{**r, "success": False} for r in ref]
        self.assertEqual(
            _paired(failed, failed, 7)["task_status"], "reference_below_gate"
        )
        self.assertEqual(_paired(ref, failed, 7)["task_status"], "outside_bounds")
        with self.assertRaises(ValueError):
            _paired(ref, ref[1:], 7)

    def test_evaluate_restarts_hidden_and_restores_learner(self):
        model = Policy("student")
        starts = []
        model.register_forward_pre_hook(lambda m, args: starts.append(args[1] is None))
        metrics = evaluate(model, "straight", episodes=2, seed=73, max_steps=3)
        self.assertTrue(model.training)
        self.assertEqual(starts, [True, False, False] * 2)
        self.assertEqual(metrics["timeout_rate"], 1)
        self.assertIsNone(metrics["risk_bce"])
        self.assertFalse(metrics["risk_ok"])

    def test_cli_pairing_and_mission_trace(self):
        with tempfile.TemporaryDirectory() as d, redirect_stdout(io.StringIO()):
            out = Path(d)
            main(
                [
                    "--out",
                    d,
                    "--stage",
                    "mission",
                    "--episodes",
                    "2",
                    "--seed",
                    "120",
                    "--max-steps",
                    "2",
                    "--policy",
                    "a=direct",
                    "--policy",
                    "b=direct",
                    "--trace",
                ]
            )
            report = json.loads((out / "summary.json").read_text())
            self.assertEqual(
                report["stages"]["mission"]["b"]["paired"]["success_ci95"], [0.0, 0.0]
            )
            episodes = [
                json.loads(line)
                for line in (out / "episodes.jsonl").read_text().splitlines()
            ]
            self.assertEqual([r["seed"] for r in episodes], [120, 121] * 2)
            self.assertTrue(all(r["unshielded"] for r in episodes))
            trace = json.loads((out / "traces/mission_b_0.json").read_text())
            self.assertEqual(trace["times"], [0.0, 0.1, 0.2])
            self.assertEqual(len(trace["routes"]), 1)
            self.assertEqual(np.shape(trace["positions"]), (3, 1, 3))
            self.assertEqual(np.shape(trace["executed"]), (2, 1, 3))
            self.assertEqual(trace["seed"], 120)
            self.assertTrue(trace["timeout"])


if __name__ == "__main__":
    unittest.main()
