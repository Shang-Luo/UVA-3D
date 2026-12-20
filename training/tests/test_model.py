"""CPU regression tests for the policy, rollout targets and training objectives."""

import math
import unittest

import torch
from torch.distributions import kl_divergence
from torch.testing import assert_close

from training.adapter import EGO_SIZE
from training.losses import DistillLoss, advantages, ppo_loss, risk_targets
from training.model import Policy, distribution, project


def setUpModule():
    original = torch.get_num_threads()
    torch.set_num_threads(1)
    unittest.addModuleCleanup(torch.set_num_threads, original)


def observations():
    torch.manual_seed(42)
    return {
        "lidar": torch.randn(2, 4, 594, 4),
        "lidar_mask": torch.rand(2, 4, 594) < 0.03,
        "neighbors": torch.randn(2, 4, 16, 8),
        "neighbors_mask": torch.rand(2, 4, 16) < 0.3,
        "ego": torch.randn(2, 4, EGO_SIZE),
        "beacon": torch.randn(2, 4, 8),
    }


class PolicyTests(unittest.TestCase):
    def test_output_shapes_and_noise(self):
        obs = observations()
        for kind, width in (("teacher", 128), ("student", 64), ("no_gru", 128)):
            with self.subTest(kind=kind):
                model = Policy(kind)
                out = model(obs)
                self.assertEqual(out["mu"].shape, (2, 4, 3))
                assert_close(out["acceleration"], project(out["mu"]))
                for key in ["value", "risk_logit"]:
                    self.assertEqual(out[key].shape, (2, 4))
                for key in ["z_lidar", "h_seq"]:
                    self.assertEqual(out[key].shape, (2, 4, width))
                self.assertEqual(out["h_next"].shape, (1, 2, width))
                assert_close(out["log_std"], torch.full((2, 4, 3), -1.5))
                with torch.no_grad():
                    model.log_std.copy_(torch.tensor([-6.0, -1.0, 2.0]))
                assert_close(
                    model(obs)["log_std"][0, 0], torch.tensor([-4.0, -1.0, 0.0])
                )

    def test_permutation_and_masks(self):
        obs, model = observations(), Policy()
        out = model(obs)
        for name in ["lidar", "neighbors"]:
            mask = name + "_mask"
            order = torch.randperm(obs[name].size(2))
            obs[name][~obs[mask]] = torch.nan
            obs[name] = obs[name][:, :, order]
            obs[mask] = obs[mask][:, :, order]
        assert_close(model(obs), out)

    def test_empty_sets_forward_and_backward(self):
        obs, model = observations(), Policy()
        for name in ["lidar", "neighbors"]:
            obs[name].fill_(torch.nan)
            obs[name + "_mask"].zero_()
        out = model(obs)
        self.assertEqual(out["z_lidar"].count_nonzero(), 0)
        self.assertTrue(all(torch.isfinite(v).all() for v in out.values()))
        out["mu"].sum().backward()
        for layer in [model.lidar, model.neighbors]:
            for param in layer.parameters():
                assert_close(param.grad, torch.zeros_like(param))

    def test_recurrent_reset_is_per_drone(self):
        obs, model = observations(), Policy()
        initial = torch.randn(1, 2, model.hidden_size)
        reset = torch.tensor([[True, False, True, False], [False, False, False, True]])
        full = model(obs, initial, reset)
        h = initial
        for t in range(4):
            frame = {k: v[:, t : t + 1] for k, v in obs.items()}
            h = h.clone()
            h[:, reset[:, t]] = 0
            step = model(frame, h)
            for key in ["mu", "h_seq", "value", "risk_logit"]:
                assert_close(step[key], full[key][:, t : t + 1])
            h = step["h_next"]
        assert_close(h, full["h_next"])
        ablation = Policy("no_gru")
        assert_close(ablation(obs, initial, reset), ablation(obs))

    def test_projection(self):
        u = torch.tensor([[10.0, -10.0, 10.0], [0.0, 0.2, -0.4]])
        action = project(u)
        assert_close(action, 5.5 * u / torch.sqrt(1 + u.square().sum(-1, keepdim=True)))
        self.assertTrue((action.norm(dim=-1) <= 5.5).all())
        assert_close(project(torch.zeros(3)), torch.zeros(3))
        self.assertGreater(float(action[0, 0]), 1.0)


class LossTests(unittest.TestCase):
    def test_gae_bootstraps_at_timeout_and_stops_at_both_boundaries(self):
        rewards = torch.tensor([[1.0, 2.0, 3.0, 4.0]])
        values = torch.tensor([[0.0, 1.0, 2.0, 3.0]])
        next_values = torch.tensor([[1.0, 5.0, 99.0, 4.0]])
        terminated = torch.tensor([[False, False, True, False]])
        truncated = torch.tensor([[False, True, False, False]])
        adv, returns = advantages(
            rewards, values, next_values, terminated, truncated, gamma=0.5, lam=0.5
        )
        assert_close(adv, torch.tensor([[1.5 + 0.25 * 3.5, 3.5, 1.0, 3.0]]))
        assert_close(returns, values + adv)

    def test_risk_ignores_unknown_tails_and_next_episodes(self):
        collision = torch.tensor([[0, 0, 0, 0, 1, 0, 0]])
        done = torch.tensor([[0, 0, 1, 0, 1, 0, 0]])
        label, mask = risk_targets(collision, done, horizon=3)
        assert_close(label, collision.new_tensor([[0, 0, 0, 1, 1, 0, 0]]).float())
        assert_close(mask, torch.tensor([[1, 0, 0, 1, 1, 0, 0]], dtype=torch.bool))

    def test_ppo_clips_raw_gaussian_ratio_and_masks_invalid_rows(self):
        out = {
            "mu": torch.zeros(1, 3, 3, requires_grad=True),
            "log_std": torch.zeros(1, 3, 3),
            "value": torch.tensor([[1.0, -2.0, 99.0]]),
            "risk_logit": torch.tensor([[0.0, 2.0, 99.0]]),
        }
        u = torch.full_like(out["mu"], 2.0)
        old_logp = (
            distribution(out).log_prob(u).detach()
            - torch.tensor([[2.0, 0.5, 9.0]]).log()
        )
        adv = torch.tensor([[1.0, -2.0, 99.0]])
        valid = torch.tensor([[True, True, False]])
        zeros = torch.zeros_like(adv)
        risk_mask = torch.tensor([[True, False, True]])
        terms = ppo_loss(out, u, old_logp, adv, zeros, valid, zeros, risk_mask)
        entropy = 1.5 * math.log(2 * math.pi * math.e)
        expected = {
            "policy": 0.2,
            "value": 2.5,
            "entropy": entropy,
            "risk": math.log(2),
            "kl": 0.25,
            "loss": 0.2 + 0.5 * 2.5 - 0.005 * entropy + 0.1 * math.log(2),
        }
        for key, val in expected.items():
            self.assertAlmostEqual(terms[key].item(), val, places=5)
        empty = ppo_loss(out, u, old_logp, adv, zeros, valid & False, zeros, risk_mask)
        self.assertTrue(all(x.item() == 0 for x in empty.values()))
        empty["loss"].backward()
        assert_close(out["mu"].grad, torch.zeros_like(u))

    def test_distillation_kl_and_training_only_projections(self):
        obs = observations()
        teacher, student = Policy(), Policy("student")
        t, s = teacher(obs), student(obs)
        valid = torch.tensor([[True, True, False, False], [True, True, True, False]])
        expected = kl_divergence(distribution(t), distribution(s))[valid].mean()
        labels = {k: t[k] for k in ("mu", "log_std")}
        policy_loss = DistillLoss(policy_only=True)(s, labels, valid, None)
        assert_close(policy_loss["loss"], expected)

        objective = DistillLoss(risk_weight=0.1, value_weight=0.2)
        self.assertEqual(objective(s, t, valid, valid & False)["lidar"].item(), 0.0)
        terms = objective(s, t, valid, obs["lidar_mask"].any(dim=-1))
        assert_close(terms["kl"], expected)
        terms["loss"].backward()
        self.assertTrue(all(p.grad is None for p in teacher.parameters()))
        for param in [*student.parameters(), *objective.parameters()]:
            self.assertTrue(torch.isfinite(param.grad).all())
        del objective
        assert_close(project(student(obs)["mu"]), project(s["mu"]))
