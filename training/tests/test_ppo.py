"""End-to-end checks using the actual simulator, including subprocess sampling."""

import csv
import io
import json
import tempfile
import unittest
from contextlib import redirect_stderr, redirect_stdout
from pathlib import Path
from unittest.mock import patch

import numpy as np
import torch

from training.adapter import ACTION_SPACE
from training.curriculum import STAGES
from training.env import COLLISION_REWARD
from training.model import Policy, distribution, project
from training.ppo import Progress, Rollout, forward, train
from training.runtime import configure, policy_load, save, save_intermediate
from training.train import parse_args
from training.vector import VectorEnv


class PPOTests(unittest.TestCase):
    def setUp(self):
        configure(17, 1)
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.path = Path(self.temp.name)

    def args(self, *extra):
        return parse_args(
            [
                "--out",
                str(self.path),
                "--envs",
                "1",
                "--workers",
                "0",
                "--steps",
                "8",
                "--epochs",
                "1",
                "--rollout",
                "4",
                "--seq-len",
                "2",
                "--eval-episodes",
                "1",
                "--max-steps",
                "3",
                "--eval-every",
                "4",
                *extra,
            ]
        )

    def test_serial_and_parallel_agree(self):
        config = {"stage": "gate_pair", "max_steps": 2}
        with VectorEnv(3, 0, 41, config) as local, VectorEnv(3, 2, 41, config) as pool:
            action = np.random.default_rng(17).normal(size=(3, 3))
            for t in range(3):
                a, b = local.step(action), pool.step(action)
                for k in local.obs:
                    np.testing.assert_allclose(local.obs[k], pool.obs[k])
                np.testing.assert_allclose(a[0], b[0])
                self.assertEqual(a[5], b[5])
                self.assertEqual(a[6], None)
                self.assertEqual(pool.reset_mask.tolist(), [t == 1] * 3)
                if t == 1:
                    self.assertEqual(len({ep["seed"] for ep in a[5]}), 3)
                    for k in a[4]:
                        np.testing.assert_allclose(a[4][k], b[4][k])
                    self.assertFalse(np.array_equal(a[4]["ego"], local.obs["ego"]))

    def test_chunk_replay_and_truncation(self):
        policy = Policy("teacher")
        with VectorEnv(2, 0, 7, {"stage": "straight", "max_steps": 3}) as vec:
            sampler = Rollout(vec, policy, None, torch.device("cpu"))
            data, episodes, replay = sampler.collect(8, 2)
            self.assertEqual(len(episodes), 4)
            self.assertIsNone(replay)
            self.assertEqual(
                data["reset"].reshape(2, 8)[0].tolist(),
                [True, False, False, True, False, False, True, False],
            )
            out = forward(policy, data)
            torch.testing.assert_close(
                distribution(out).log_prob(data["u"]),
                data["logp"],
                rtol=1e-5,
                atol=1e-5,
            )
            self.assertAlmostEqual(
                float(data["adv"][data["valid"]].mean()), 0, places=5
            )
            self.assertFalse(data["risk_mask"].any())
            self.assertTrue(
                (
                    data["returns"][data["trunc"]]
                    != data["reward"][data["trunc"]] / abs(COLLISION_REWARD)
                ).all()
            )

    def test_rollout_executes_sampled_acceleration(self):
        policy = Policy()
        with VectorEnv(1, 0, 7, {"stage": "gate_pair", "max_steps": 10}) as vec:
            with patch.object(vec, "step", wraps=vec.step) as step:
                data, _, _ = Rollout(vec, policy, None, "cpu").collect(2, 2)
            applied = np.stack([call.args[0][0] for call in step.call_args_list])
            np.testing.assert_allclose(applied, project(data["u"][0]).numpy())
            self.assertTrue((data["valid"]).all())

    def test_checkpoint_resume_render_and_logs(self):
        stream = io.StringIO()
        with redirect_stdout(stream):
            train(self.args("--render", "--save-every", "1"))
            train(self.args("--resume", str(self.path / "latest.pt"), "--steps", "12"))
        self.assertIn("loss=", stream.getvalue())
        for f in (
            "train.log",
            "validation.jsonl",
            "episodes.jsonl",
            "best.pt",
            "step-4.pt",
            "replay.html",
        ):
            self.assertTrue((self.path / f).stat().st_size)
        _, state = policy_load(self.path / "latest.pt")
        self.assertEqual((state["steps"], state["update"]), (12, 3))
        records = [
            json.loads(line)
            for line in (self.path / "metrics.jsonl").read_text().splitlines()
        ]
        self.assertEqual([r["steps"] for r in records], [4, 8, 12])
        self.assertTrue(all(np.isfinite(r["loss"]) for r in records))
        with (self.path / "metrics.csv").open() as f:
            self.assertEqual(len(list(csv.DictReader(f))), 3)

    def test_curriculum_gate_and_resume(self):
        result = {
            "success_rate": 0.9,
            "collision_rate": 0.05,
            "mean_return": 1.0,
            "risk_ok": False,
        }
        with (
            patch(
                "training.evaluate.evaluate",
                side_effect=[result, dict(result, mean_return=0.5)],
            ),
            redirect_stdout(io.StringIO()),
        ):
            train(self.args("--curriculum", "--stage-budget", "8", "--save-every", "1"))
        _, first = policy_load(self.path / "step-4.pt")
        self.assertEqual(first["consecutive"], 1)
        self.assertEqual(first["stage"], "straight")
        args = self.args("--resume", str(self.path / "step-4.pt"), "--eval-seed", "99")
        self.assertEqual(Progress.restore(args, first).consecutive, 0)
        _, second = policy_load(self.path / "step-8.pt")
        self.assertEqual((second["stage"], second["stage_steps"]), ("wall", 0))
        _, best = policy_load(self.path / "best-straight.pt")
        _, final = policy_load(self.path / "final-straight.pt")
        self.assertEqual(best["steps"], 4)
        self.assertEqual((final["stage"], final["steps"]), ("straight", 8))
        self.assertEqual(final["stage_end"], "passed")
        self.assertEqual(final["consecutive"], 2)
        self.assertNotIn("stage_end", second)
        self.assertEqual(len(list((self.path / "intermediate").glob("*.pt"))), 1)

    def test_reject_velocity_checkpoints(self):
        p = self.path / "old.pt"
        for marker in ({}, {"action_space": "velocity"}):
            save(p, {**marker, "kind": "teacher", "model": Policy().state_dict()})
            for option in ("--init", "--resume"):
                with self.assertRaisesRegex(ValueError, "加速度"):
                    train(self.args(option, str(p)))

    def test_all_curriculum_transitions(self):
        progress = Progress(STAGES[0], 4)
        for expected in STAGES[1:]:
            progress.steps += 8
            progress.stage_steps = 8
            progress.consecutive = 2
            progress.advance(4)
            self.assertEqual(progress.stage, expected)
            self.assertEqual((progress.stage_steps, progress.consecutive), (0, 0))
            self.assertEqual(progress.next_eval, progress.steps + 4)

    def test_lowest_loss_is_independent_and_survives_resume(self):
        with redirect_stdout(io.StringIO()):
            train(self.args("--eval-episodes", "0"))
            train(
                self.args(
                    "--resume",
                    str(self.path / "latest.pt"),
                    "--steps",
                    "12",
                    "--eval-episodes",
                    "0",
                )
            )
        rows = [
            json.loads(s)
            for s in (self.path / "metrics.jsonl").read_text().splitlines()
        ]
        low = min(rows, key=lambda row: row["loss"])
        _, state = policy_load(self.path / "min-loss-straight.pt")
        self.assertEqual(state["steps"], low["steps"])
        self.assertEqual(state["update_loss"], low["loss"])
        _, last = policy_load(self.path / "latest.pt")
        self.assertEqual(last["lowest_loss"], low["loss"])
        self.assertFalse((self.path / "best.pt").exists())

    def test_intermediate_thinning_across_resume(self):
        for step in range(1, 81):
            save_intermediate(self.path, {"steps": step}, 20)
        files = sorted((self.path / "intermediate").glob("*.pt"))
        self.assertEqual(len(files), 20)
        steps = [torch.load(p, weights_only=True)["steps"] for p in files]
        self.assertEqual((steps[0], steps[-1]), (1, 80))
        self.assertLess(max(np.diff(steps)), 10)
        save_intermediate(self.path, {"steps": 81}, 1)
        self.assertEqual(len(list((self.path / "intermediate").glob("*.pt"))), 1)

    def test_lower_rate_on_resume(self):
        with redirect_stdout(io.StringIO()):
            train(self.args("--eval-episodes", "0"))
            train(
                self.args(
                    "--resume",
                    str(self.path / "latest.pt"),
                    "--steps",
                    "16",
                    "--lr",
                    "0.00006",
                    "--eval-episodes",
                    "0",
                )
            )
        rows = [
            json.loads(s)
            for s in (self.path / "metrics.jsonl").read_text().splitlines()
        ]
        for row, expected in zip(rows, [3e-4, 3e-5, 2.4e-5, 6e-6], strict=True):
            self.assertAlmostEqual(row["lr"], expected, places=10)
        for bad in ("0", "-1", "nan", "inf"):
            with redirect_stderr(io.StringIO()), self.assertRaises(SystemExit):
                self.args("--lr", bad, "--resume", str(self.path / "latest.pt"))

    def test_progress_and_single_stage_final(self):
        stream = io.StringIO()
        with redirect_stdout(io.StringIO()), redirect_stderr(stream):
            train(self.args("--progress", "on", "--keep-intermediate", "0"))
        self.assertIn("PPO straight", stream.getvalue())
        self.assertIn("Validation", stream.getvalue())
        self.assertNotIn("\x1b", (self.path / "train.log").read_text())
        self.assertFalse((self.path / "intermediate").exists())
        _, state = policy_load(self.path / "final-straight.pt")
        self.assertEqual((state["stage_end"], state["steps"]), ("steps", 8))

    def test_online_student_uses_own_actions_and_frozen_teacher(self):
        from training.trajectories import checkpoint_id

        teacher, student = self.path / "teacher.pt", self.path / "student.pt"
        save(
            teacher,
            {
                "action_space": ACTION_SPACE,
                "kind": "teacher",
                "model": Policy().state_dict(),
            },
        )
        teacher_id = checkpoint_id(teacher)
        save(
            student,
            {
                "action_space": ACTION_SPACE,
                "kind": "student",
                "model": Policy("student").state_dict(),
                "teacher_sha256": teacher_id,
            },
        )
        args = self.args(
            "--init", str(student), "--teacher", str(teacher), "--eval-episodes", "0"
        )
        with redirect_stdout(io.StringIO()):
            train(args)
        self.assertEqual(checkpoint_id(teacher), teacher_id)
        model, state = policy_load(self.path / "latest.pt")
        self.assertEqual(model.kind, "student")
        self.assertIn("projections", state)
        rows = [
            json.loads(line)
            for line in (self.path / "metrics.jsonl").read_text().splitlines()
        ]
        self.assertEqual([x["distill_weight"] for x in rows], [0.2, 0.0])
        self.assertGreater(rows[0]["distill"], 0)
        self.assertLess(abs(rows[0]["kl"]), 1e-5)

    def test_budget_failure_stops_without_promotion(self):
        with redirect_stdout(io.StringIO()):
            train(self.args("--curriculum", "--stage-budget", "4"))
        _, state = policy_load(self.path / "latest.pt")
        self.assertEqual((state["stage"], state["steps"]), ("straight", 4))
        _, final = policy_load(self.path / "final-straight.pt")
        self.assertEqual(final["stage_end"], "budget")
        self.assertIn("needs review", (self.path / "train.log").read_text())


if __name__ == "__main__":
    unittest.main()
