"""Recurrent PPO and student supervision on per-aircraft [batch, time] rows."""

import torch
from torch import nn
from torch.nn import functional as F

from .model import distribution, project


def _mean(x, valid):
    """Empty masks contribute a differentiable zero (e.g. masked risk windows)."""
    return x.masked_fill(~valid, 0).sum() / valid.sum().clamp_min(1)


@torch.no_grad()
def advantages(
    rewards, values, next_values, terminated, truncated, gamma=0.99, lam=0.95
):
    """Use final pre-reset values for truncated episodes, no episode leakage."""
    delta = rewards + gamma * next_values.masked_fill(terminated, 0) - values
    continuation = ~(terminated | truncated)
    result = torch.empty_like(delta)
    carry = delta.new_zeros(delta.size(0))
    for t in range(delta.size(1) - 1, -1, -1):
        carry = delta[:, t] + gamma * lam * continuation[:, t] * carry
        result[:, t] = carry
    return result, result + values


@torch.no_grad()
def risk_targets(collision, done, horizon=10):
    """Label transitions t..t+horizon-1 within the same executed episode.

    Include the current action's outcome. A short window supplies a label only
    when a collision is already known. No padded tail is treated as a safe stop.
    """
    if horizon < 1:
        raise ValueError("Risk horizon must be positive")
    collision = collision.bool()
    done = done.bool()
    hit = torch.zeros_like(collision)
    known = torch.zeros_like(hit)
    active = torch.ones_like(hit)
    for offset in range(min(horizon, collision.size(1))):
        length = collision.size(1) - offset
        hit[:, :length] |= active[:, :length] & collision[:, offset:]
        if offset == horizon - 1:
            known[:, :length] = active[:, :length]
        active[:, :length] &= ~done[:, offset:]
    return hit.float(), known | hit


def ppo_loss(out, u, old_logp, adv, returns, valid, risk, risk_mask):
    """Compute masked PPO losses. Normalize advantages over the rollout first."""
    policy = distribution(out)
    log_ratio = (policy.log_prob(u) - old_logp).masked_fill(~valid, 0)
    ratio = log_ratio.exp()
    clipped = ratio.clamp(0.8, 1.2)
    actor = -_mean(torch.minimum(ratio * adv, clipped * adv), valid)
    critic = _mean((out["value"] - returns).square(), valid)
    entropy = _mean(policy.entropy(), valid)
    risk_loss = _mean(
        F.binary_cross_entropy_with_logits(out["risk_logit"], risk, reduction="none"),
        valid & risk_mask,
    )
    # Non-negative sampled estimate of KL(old || new) for early stopping.
    log_ratio = log_ratio.detach()
    return {
        "loss": actor + 0.5 * critic - 0.005 * entropy + 0.1 * risk_loss,
        "policy": actor,
        "value": critic,
        "entropy": entropy,
        "risk": risk_loss,
        "kl": _mean(log_ratio.expm1() - log_ratio, valid),
    }


class DistillLoss(nn.Module):
    """Training-only projections. They are never part of the student policy."""

    def __init__(self, policy_only=False, risk_weight=0.0, value_weight=0.0):
        super().__init__()
        self.policy_only = policy_only
        self.risk_weight = risk_weight
        self.value_weight = value_weight
        self.lidar_proj = nn.Linear(64, 128, bias=False)
        self.temporal_proj = nn.Linear(64, 128, bias=False)

    def forward(self, student, teacher, valid, lidar_valid):
        """Match KL(teacher || student) on Gaussian actions, before projection."""
        mu_s, log_s = student["mu"], student["log_std"]
        mu_t, log_t = teacher["mu"].detach(), teacher["log_std"].detach()
        kl_axes = (
            log_s
            - log_t
            + 0.5
            * (
                (2 * (log_t - log_s)).exp()
                + ((mu_t - mu_s) * (-log_s).exp()).square()
                - 1
            )
        )
        kl = _mean(kl_axes.sum(-1), valid)
        acceleration = lidar = temporal = risk = value = kl.new_zeros(())
        if not self.policy_only:
            acceleration = _mean(
                F.smooth_l1_loss(project(mu_s), project(mu_t), reduction="none").mean(
                    -1
                ),
                valid,
            )
            lidar = _mean(
                1
                - F.cosine_similarity(
                    self.lidar_proj(student["z_lidar"]),
                    teacher["z_lidar"].detach(),
                    dim=-1,
                ),
                valid & lidar_valid,
            )
            temporal = _mean(
                1
                - F.cosine_similarity(
                    self.temporal_proj(student["h_seq"]),
                    teacher["h_seq"].detach(),
                    dim=-1,
                ),
                valid,
            )
            if self.risk_weight:
                target = teacher["risk_logit"].detach().reshape_as(valid).sigmoid()
                risk = _mean(
                    F.binary_cross_entropy_with_logits(
                        student["risk_logit"], target, reduction="none"
                    ),
                    valid,
                )
            if self.value_weight:
                target = teacher["value"].detach().reshape_as(valid)
                value = _mean((student["value"] - target).square(), valid)
        return {
            "loss": kl
            + 0.5 * acceleration
            + 0.1 * (lidar + temporal)
            + self.risk_weight * risk
            + self.value_weight * value,
            "kl": kl,
            "acceleration": acceleration,
            "lidar": lidar,
            "temporal": temporal,
            "risk": risk,
            "value": value,
        }
