"""Small integration tests use the real simulator, never a web service."""

import io
import json
import tempfile
import unittest
from contextlib import redirect_stdout
from pathlib import Path

import numpy as np
import torch

from training.adapter import ACTION_SPACE, OBS_KEYS
from training.distill import main
from training.model import Policy, project
from training.runtime import configure, policy_load, save, tensor_obs
from training.trajectories import LABELS, checkpoint_id, dataset


class DistillTest(unittest.TestCase):
    def setUp(self):
        configure(42, 1)
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.teacher = self.root / "teacher.pt"
        self.data = self.root / "trajectories"
        self.student = self.root / "student"
        self.loop = self.root / "loop"
        save(
            self.teacher,
            {
                "model": Policy().state_dict(),
                "kind": "teacher",
                "action_space": ACTION_SPACE,
                "risk_ok": False,
            },
        )

    def cli(self, mode, *options):
        with redirect_stdout(io.StringIO()):
            main([mode, "--data", str(self.data), *map(str, options)])

    def test_collect_relabel_and_mix(self):
        self.cli(
            "collect",
            "--teacher",
            self.teacher,
            "--episodes",
            3,
            "--stage",
            "gate_pair",
            "--max-steps",
            5,
        )
        meta, train, held_out = dataset(self.data)
        self.assertEqual(len(set(train + held_out)), 3)
        self.assertEqual(len(held_out), 1)
        self.assertEqual(meta["teacher_sha256"], checkpoint_id(self.teacher))
        with np.load(held_out[0], allow_pickle=False) as shard:
            self.assertEqual(shard["lidar"].shape, (1, 5, 594, 4))
            self.assertEqual(shard["reset"].dtype, np.bool_)
            self.assertTrue(shard["reset"][:, 0].all())
            self.assertFalse(shard["reset"][:, 1:].any())
            self.assertTrue(shard["truncated"][:, -1].all())
            np.testing.assert_allclose(shard["time"][0], np.arange(5) * 0.1)
            np.testing.assert_allclose(
                shard["previous"][:, 1:], shard["executed"][:, :-1]
            )

        fit_opts = ("--seq-len", 2, "--batch-size", 2)
        self.cli("fit", "--out", self.student, "--epochs", 1, *fit_opts)
        row = json.loads((self.student / "metrics.jsonl").read_text())
        self.assertEqual((row["steps"], row["val_steps"]), (10, 5))
        self.assertEqual(row["risk"], 0.0)
        self.assertTrue(np.isfinite(row["loss"]))
        # Validate truncation keeps exactly the same history as a full forward pass.
        actor, _ = policy_load(self.student / "best.pt")
        with torch.no_grad(), np.load(held_out[0]) as shard:
            inputs = tensor_obs({k: shard[k] for k in OBS_KEYS}, "cpu")
            out = actor(inputs)
            expected = (
                torch.distributions.kl_divergence(
                    torch.distributions.Normal(
                        torch.from_numpy(shard["mu"]),
                        torch.from_numpy(shard["log_std"]).exp(),
                    ),
                    torch.distributions.Normal(out["mu"], out["log_std"].exp()),
                )
                .sum(-1)
                .mean()
            )
            self.assertAlmostEqual(row["val_kl"], expected.item(), places=5)

        self.cli(
            "loop",
            "--out",
            self.loop,
            "--teacher",
            self.teacher,
            "--student",
            self.student / "best.pt",
            "--rounds",
            2,
            "--episodes",
            1,
            "--max-steps",
            4,
            *fit_opts,
        )
        records = (self.loop / "metrics.jsonl").read_text().splitlines()
        self.assertEqual(len(records), 2)
        self.assertGreater(json.loads(records[0])["steps"], 4)
        self.assertEqual(json.loads(records[0])["val_steps"], 5)
        frozen, _ = policy_load(self.teacher)
        episode = next((self.loop / "round-01").glob("*.npz"))
        with torch.no_grad(), np.load(episode, allow_pickle=False) as shard:
            inputs = tensor_obs({k: shard[k] for k in OBS_KEYS}, "cpu")
            labels = frozen(inputs)
            for key in LABELS:
                torch.testing.assert_close(
                    torch.from_numpy(shard[key]).reshape_as(labels[key]), labels[key]
                )
            executed_by = project(actor(inputs)["mu"])
            torch.testing.assert_close(torch.from_numpy(shard["action"]), executed_by)
            self.assertFalse(torch.allclose(executed_by, project(labels["mu"])))

    def test_policy_only_and_validation_seed_guard(self):
        self.cli(
            "collect",
            "--teacher",
            self.teacher,
            "--episodes",
            2,
            "--max-steps",
            2,
            "--blackout",
            1,
        )
        meta, _, _ = dataset(self.data)
        self.assertTrue(all(ep["lost_lock"] for ep in meta["episodes"]))
        self.cli("fit", "--out", self.student, "--epochs", 1, "--policy-only")
        row = json.loads((self.student / "metrics.jsonl").read_text())
        self.assertEqual(row["loss"], row["kl"])
        with self.assertRaisesRegex(ValueError, "seed"):
            self.cli(
                "loop",
                "--teacher",
                self.teacher,
                "--student",
                self.student / "best.pt",
                "--seed",
                42000,
                "--out",
                self.loop,
            )
