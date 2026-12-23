"""Compare online decisions against exact replay windows on the real simulator."""

import unittest

import torch

from training.attention import AttentionPolicy
from training.model import distribution
from training.ppo import Rollout, forward, minibatches, single
from training.runtime import configure
from training.vector import VectorEnv


class WindowTests(unittest.TestCase):
    def setUp(self):
        configure(17, 1)
        self.policy = AttentionPolicy(window=5, width=32, layers=2, heads=4)

    def test_replay_after_reset_and_across_updates(self):
        with VectorEnv(2, 0, 17, {"stage": "gate_one", "max_steps": 5}) as vec:
            sampler = Rollout(vec, self.policy, None, torch.device("cpu"))
            for _ in range(4):
                data, _, _ = sampler.collect(3, 1)
                n = 0
                for batch in minibatches(data, 4, "cpu"):
                    out = forward(self.policy, batch)
                    logp = distribution(out).log_prob(batch["u"])
                    torch.testing.assert_close(
                        logp, batch["logp"], atol=1e-5, rtol=1e-5
                    )
                    torch.testing.assert_close(
                        out["value"], batch["value"], atol=1e-5, rtol=1e-5
                    )
                    n += len(logp)
                self.assertEqual(n, 6)
                # Stored observations must be re-encoded after a policy update.
                with torch.no_grad():
                    self.policy.query.add_(torch.randn_like(self.policy.query) * 0.05)

    def test_causality_reset_eviction_and_gradients(self):
        with VectorEnv(1, 0, 17, {"stage": "wall"}) as vec:
            obs = {
                k: v.repeat_interleave(6, 1) for k, v in single(vec.obs, "cpu").items()
            }
        obs["dt"].fill_(0.1)
        obs["reset"] = torch.tensor([[True, False, False, True, False, False]])
        obs["lidar_mask"][:, 1] = False
        obs["lidar"][:, 1] = torch.nan
        obs["ego"][:, 2, 22:25] = 0.7
        out = self.policy.sequence({k: v[:, :5] for k, v in obs.items()})
        self.assertEqual(tuple(out.shape), (1, 5, 32))
        self.assertTrue(torch.isfinite(out).all())
        before = out.detach()
        obs["ego"][:, 2] += 2
        after = self.policy.sequence({k: v[:, :5] for k, v in obs.items()})
        torch.testing.assert_close(before[:, :2], after[:, :2])
        torch.testing.assert_close(before[:, 3:], after[:, 3:])
        self.assertFalse(torch.allclose(before[:, 2], after[:, 2]))
        pred = self.policy(obs)
        tail = self.policy({k: v[:, 1:] for k, v in obs.items()})
        torch.testing.assert_close(pred["mu"], tail["mu"])
        self.assertEqual(pred["h_next"]["ego"].shape[1], 4)
        pred["mu"].sum().backward()
        grad = self.policy.spatial.points[0].weight.grad
        self.assertTrue(torch.isfinite(grad).all())
        self.assertGreater(grad.abs().sum().item(), 0)
