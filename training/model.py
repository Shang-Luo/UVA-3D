"""Policies for current-scan navigation. Rows are aircraft, columns are time."""

import itertools

import torch
from torch import nn
from torch.distributions import Independent, Normal

from backend.engine import MAX_ACCEL

from .adapter import ACCELERATION_EGO, VELOCITY_EGO


def project_acceleration(u: torch.Tensor) -> torch.Tensor:
    """Match the training branch's 3-D radial squash. Units are FLU m/s²."""
    return MAX_ACCEL * u * torch.rsqrt(1 + u.square().sum(dim=-1, keepdim=True))


def project(u: torch.Tensor) -> torch.Tensor:
    """Bound raw actions before the environment applies speed and safety limits."""
    action = u.tanh()
    xy = action[..., :2]
    xy = xy / xy.norm(dim=-1, keepdim=True).clamp_min(1)
    return torch.cat((xy, action[..., 2:]), dim=-1)


def distribution(out: dict[str, torch.Tensor]) -> Independent:
    """PPO likelihoods refer to the raw Gaussian draws, before projection."""
    normal = Normal(out["mu"], out["log_std"].exp(), validate_args=False)
    return Independent(normal, 1)


def encoder(*widths: int) -> nn.Sequential:
    layers = []
    for n_in, n_out in itertools.pairwise(widths):
        layers.extend([nn.Linear(n_in, n_out), nn.SiLU()])
    return nn.Sequential(*layers)


class SetEncoder(nn.Module):
    """Pointwise features with a separate masked maximum for every frame."""

    def __init__(self, *widths: int):
        super().__init__()
        self.mlp = encoder(*widths)

    def forward(self, items, mask):
        if items.device.type == "cpu":
            # Pack only hits, in row-major order. Empty segments produce -inf.
            lengths = mask.sum(dim=-1).flatten()
            encoded = self.mlp(items[mask])
            pooled = torch.segment_reduce(encoded, "max", lengths=lengths)
            pooled = pooled.reshape(*mask.shape[:-1], encoded.size(-1))
        else:
            # Fixed-sized GPU batches avoid host sync for ragged indexing.
            pad = ~mask.unsqueeze(-1)
            encoded = self.mlp(items.masked_fill(pad, 0))
            pooled = encoded.masked_fill(pad, -torch.inf).amax(dim=-2)
        return pooled.masked_fill(~mask.any(dim=-1, keepdim=True), 0)


class Policy(nn.Module):
    """Four-stream PointNet + GRU. Each caller owns its recurrent state."""

    def __init__(self, kind="teacher", *, acceleration=False, velocity40=False):
        super().__init__()
        if kind not in ("teacher", "student", "no_gru"):
            raise ValueError(f"Unknown policy kind: {kind}")
        self.kind = kind
        self.acceleration = acceleration
        self.velocity40 = velocity40
        width = 16 if kind == "student" else 32
        h = self.hidden_size = 4 * width

        self.lidar = SetEncoder(4, width, 2 * width, h)
        self.neighbors = SetEncoder(8, width, 2 * width)
        self.ego = encoder(
            ACCELERATION_EGO if acceleration or velocity40 else VELOCITY_EGO,
            2 * width,
            2 * width,
        )
        self.beacon = encoder(8, width, width)
        self.fusion = nn.Sequential(
            nn.Linear(9 * width, 6 * width), nn.LayerNorm(6 * width), nn.SiLU()
        )
        if kind == "no_gru":
            self.temporal = encoder(6 * width, h)
        else:
            self.temporal = nn.GRU(6 * width, h, batch_first=True)
        self.actor = nn.Sequential(
            nn.Linear(h, 2 * width), nn.SiLU(), nn.Linear(2 * width, 3)
        )
        self.critic = nn.Sequential(
            nn.Linear(h, 2 * width), nn.SiLU(), nn.Linear(2 * width, 1)
        )
        self.risk = nn.Sequential(nn.Linear(h, width), nn.SiLU(), nn.Linear(width, 1))
        self.log_std = nn.Parameter(torch.full((3,), -0.7))

    def _sequence(self, x, hidden, reset):
        if self.kind == "no_gru":
            return self.temporal(x), x.new_zeros(1, x.size(0), self.hidden_size)
        if reset is None:
            return self.temporal(x, hidden)

        # Split only at boundaries so uninterrupted spans use the fused GRU.
        # A waypoint change is not a reset. Only reset the affected batch rows.
        cuts = (
            (reset[:, 1:].any(dim=0).nonzero().flatten() + 1).tolist()
            if x.size(1) > 1
            else []
        )
        start = 0
        spans = []
        for end in [*cuts, x.size(1)]:
            if hidden is not None:
                hidden = hidden.masked_fill(reset[None, :, start, None], 0)
            y, hidden = self.temporal(x[:, start:end], hidden)
            spans.append(y)
            start = end
        return (torch.cat(spans, dim=1) if cuts else spans[0]), hidden

    def forward(self, obs, hidden=None, reset=None):
        """obs fields [B,T,...], hidden [1,B,H], reset [B,T] before each step."""
        lidar = self.lidar(obs["lidar"], obs["lidar_mask"])
        neighbors = self.neighbors(obs["neighbors"], obs["neighbors_mask"])
        x = torch.cat(
            (lidar, neighbors, self.ego(obs["ego"]), self.beacon(obs["beacon"])), dim=-1
        )
        seq, h_next = self._sequence(self.fusion(x), hidden, reset)
        mu = self.actor(seq)
        return {
            "mu": mu,
            "log_std": self.log_std.clamp(-4.0, 0.0).expand_as(mu),
            "value": self.critic(seq).squeeze(-1),
            "risk_logit": self.risk(seq).squeeze(-1),
            "z_lidar": lidar,
            "h_seq": seq,
            "h_next": h_next,
        }
