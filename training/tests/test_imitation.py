"""Navigator collection, masked sequence regression and deployment compatibility."""

import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import numpy as np
import torch

from backend.beacon import Navigator
from backend.engine import MAX_ACCEL
from backend.geometry import rotation
from backend.model import Aircraft, Scene, Waypoint
from training.adapter import OBS_KEYS
from training.env import Env
from training.expert import demonstrate, tracking_action
from training.imitation import dataset, main
from training.runtime import policy_load
from training.sequences import chunks


class ImitationTests(unittest.TestCase):
    def test_frame_and_limit(self):
        rot = rotation(np.array([[0.0, 0.0, np.pi / 2]]))[0]
        action = tracking_action(np.array([2.0, 0.0, 0.0]), np.zeros(3), rot)
        np.testing.assert_allclose(action, [[0.0, -MAX_ACCEL, 0.0]], atol=1e-6)
        np.testing.assert_allclose(rot @ action[0], [MAX_ACCEL, 0.0, 0.0], atol=1e-6)

    def test_navigation_and_replay(self):
        with patch.object(
            Navigator, "fly", autospec=True, side_effect=Navigator.fly
        ) as fly:
            data, result = demonstrate(Env("wall"), 17)
        self.assertEqual(result, "success")
        self.assertEqual(fly.call_count, int(data["valid"].sum()))
        self.assertEqual(set(data), {*OBS_KEYS, "action", "behavior", "reset", "valid"})
        self.assertEqual(data["reset"].sum(), 1)
        env = Env("wall")
        obs = env.reset(17)
        for t, action in enumerate(data["action"][0]):
            for key in OBS_KEYS:
                np.testing.assert_array_equal(data[key][:, t], obs[key])
            obs, _, _, _, info = env.step(action[None])
        self.assertTrue(info["success"])

    def test_corrective_demonstrations(self):
        clean, _ = demonstrate(Env("straight"), 17)
        noisy, result = demonstrate(Env("straight"), 17, noise_std=0.5)
        self.assertEqual(result, "success")
        np.testing.assert_array_equal(clean["behavior"], clean["action"])
        np.testing.assert_array_equal(clean["action"][0, 0], noisy["action"][0, 0])
        self.assertFalse(np.array_equal(noisy["behavior"][0, 0], noisy["action"][0, 0]))
        self.assertFalse(np.array_equal(clean["ego"][0, 1], noisy["ego"][0, 1]))
        self.assertLessEqual(
            np.linalg.norm(noisy["behavior"], axis=-1).max(), MAX_ACCEL + 1e-5
        )

    def test_landing_and_handover(self):
        scene = Scene(
            drones=[Aircraft(id="one", start=(0, 0, 2))],
            waypoints=[
                Waypoint(kind="land", position=(1, 0, 0), radius=0.6),
                (2, 0, 2),
            ],
            obstacles=[],
        )
        data, status = demonstrate(Env(scene=scene), 6)
        self.assertEqual(status, "success")
        valid = data["valid"][0]
        self.assertTrue(valid[0] and valid[-1] and not valid.all())
        self.assertEqual(data["reset"].sum(), 1)
        np.testing.assert_array_equal(data["action"][0, ~valid], 0)

    def test_failed_episode_discarded(self):
        self.assertEqual(demonstrate(Env("wall", max_steps=1), 17), (None, "timeout"))
        with self.assertRaises(ValueError):
            demonstrate(Env("wall", delay=1), 17)

    def test_collect_fit_and_load(self):
        with tempfile.TemporaryDirectory() as tmp:
            data, out = Path(tmp) / "data", Path(tmp) / "out"
            main(
                [
                    "collect",
                    "--data",
                    str(data),
                    "--stage",
                    "straight",
                    "--episodes",
                    "2",
                ]
            )
            train, val = dataset(data)
            self.assertFalse(set(train).intersection(val))
            spans = list(chunks(train + val, 2, 16, ("action",)))
            self.assertTrue(spans[0][1]["reset"][:, 0].all())
            self.assertFalse(spans[1][1]["reset"].any())
            self.assertFalse(spans[-1][1]["valid"].all())
            main(["fit", "--data", str(data), "--out", str(out), "--epochs", "2"])
            policy, state = policy_load(out / "best.pt")
            self.assertFalse(state["risk_ok"])
            rows = [
                json.loads(s) for s in (out / "metrics.jsonl").read_text().splitlines()
            ]
            self.assertEqual(
                state["validation_mse"], min(r["validation_mse"] for r in rows)
            )
            self.assertTrue(torch.isfinite(policy.actor[-1].weight).all())
            self.assertGreater(policy.actor[-1].bias.abs().sum().item(), 0)
