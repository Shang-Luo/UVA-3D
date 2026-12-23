"""Fixed-window autoregressive policy. Each prediction sees at most K raw frames."""

import math

import torch
import torch.nn.functional as F
from torch import nn

from .adapter import OBS_KEYS, RAYS
from .model import SetEncoder, encoder, project

FIELDS = (*OBS_KEYS, "dt", "reset")
TOKENS = 20


class Sectors(nn.Module):
    """Eight azimuth sectors centred on forward, split at the FLU horizon."""

    def __init__(self, width):
        super().__init__()
        self.points = encoder(4, 32, 64, 128)
        self.proj = nn.Sequential(nn.Linear(260, width), nn.LayerNorm(width), nn.SiLU())

    def forward(self, points, mask):
        # Work on flattened frames. Only valid returns enter the reductions.
        n = points.size(0)
        p = points.masked_fill(~mask[..., None], 0)
        x, y, z, _ = p.unbind(-1)
        sector = (torch.atan2(y, x) * (4 / math.pi) + 0.5).floor().long() % 8
        sector = sector + 8 * (z < 0).long()
        index = sector[..., None]
        hits = mask[..., None].to(p.dtype)
        count = p.new_zeros(n, 16, 1).scatter_add_(1, index, hits)
        present = count > 0
        divisor = count.clamp_min(1)
        distance = p[..., :3].norm(dim=-1, keepdim=True)
        nearest = p.new_ones(n, 16, 1).scatter_reduce_(
            1, index, distance.masked_fill(~mask[..., None], 1), "amin"
        )
        mean = p.new_zeros(n, 16, 1).scatter_add_(1, index, distance) / divisor
        geometry = torch.cat((nearest * present, mean, count / RAYS, present), -1)
        f = self.points(p)
        ids = index.expand_as(f)
        avg = (
            f.new_zeros(n, 16, 128).scatter_add_(1, ids, f * hits.to(f.dtype)) / divisor
        )
        peak = f.new_full((n, 16, 128), -torch.inf).scatter_reduce_(
            1, ids, f.masked_fill(~mask[..., None], -torch.inf), "amax"
        )
        return self.proj(torch.cat((peak.masked_fill(~present, 0), avg, geometry), -1))


def rotate(x, cos, sin):
    a, b = x.chunk(2, -1)
    return torch.cat((a * cos - b * sin, b * cos + a * sin), -1)


class Block(nn.Module):
    def __init__(self, width, heads):
        super().__init__()
        self.heads = heads
        self.norm = nn.LayerNorm(width)
        self.qkv = nn.Linear(width, 3 * width)
        self.out = nn.Linear(width, width)
        self.ffn = nn.Sequential(
            nn.LayerNorm(width),
            nn.Linear(width, 4 * width),
            nn.GELU(),
            nn.Linear(4 * width, width),
        )

    def forward(self, x, allowed, cos, sin):
        b, l, d = x.shape
        q, k, v = (
            self.qkv(self.norm(x)).view(b, l, 3, self.heads, -1).permute(2, 0, 3, 1, 4)
        )
        attended = F.scaled_dot_product_attention(
            rotate(q, cos, sin), rotate(k, cos, sin), v, attn_mask=allowed
        )
        x = x + self.out(attended.transpose(1, 2).reshape(b, l, d))
        return x + self.ffn(x)


def token_mlp(inputs, width):
    return nn.Sequential(
        encoder(inputs, 64, 128), nn.Linear(128, width), nn.LayerNorm(width)
    )


class AttentionPolicy(nn.Module):
    kind = "attention"

    def __init__(self, window=32, width=256, layers=6, heads=8):
        super().__init__()
        if min(window, width, layers, heads) < 1 or width % (2 * heads):
            raise ValueError(
                "Positive dimensions and even attention head size required"
            )
        self.config = {
            "window": window,
            "width": width,
            "layers": layers,
            "heads": heads,
        }
        self.window = window
        self.spatial = Sectors(width)
        self.ego = encoder(38, 64, 128)
        self.neighbors = SetEncoder(8, 32, 64)
        self.state = nn.Sequential(nn.Linear(192, width), nn.LayerNorm(width))
        self.goal = token_mlp(8, width)
        self.action = token_mlp(3, width)
        self.query = nn.Parameter(torch.randn(width) * 0.02)
        self.region = nn.Parameter(torch.randn(16, width) * 0.02)
        self.types = nn.Parameter(torch.randn(5, width) * 0.02)
        self.blocks = nn.ModuleList(Block(width, heads) for _ in range(layers))
        self.norm = nn.LayerNorm(width)
        self.actor = nn.Sequential(nn.Linear(width, 128), nn.SiLU(), nn.Linear(128, 3))
        self.critic = nn.Sequential(nn.Linear(width, 128), nn.SiLU(), nn.Linear(128, 1))
        self.risk = nn.Sequential(nn.Linear(width, 64), nn.SiLU(), nn.Linear(64, 1))
        nn.init.orthogonal_(self.actor[-1].weight, gain=0.01)
        nn.init.zeros_(self.actor[-1].bias)
        self.log_std = nn.Parameter(torch.full((3,), -1.5))
        half = width // (2 * heads)
        self.register_buffer(
            "freq", 10000 ** (-torch.arange(half).float() / half), persistent=False
        )

    def tokens(self, obs):
        ego = obs["ego"]
        b, t = ego.shape[:2]
        sectors = self.spatial(
            obs["lidar"].flatten(0, 1), obs["lidar_mask"].flatten(0, 1)
        )
        sectors = sectors.view(b, t, 16, -1) + self.region + self.types[0]
        peers = self.neighbors(obs["neighbors"], obs["neighbors_mask"])
        state = self.ego(torch.cat((ego[..., :22], ego[..., 25:], obs["dt"] * 10), -1))
        state = self.state(torch.cat((state, peers), -1))
        extra = torch.stack(
            (
                state,
                self.goal(obs["beacon"]),
                self.action(ego[..., 22:25]),
                self.query.expand_as(state),
            ),
            dim=2,
        )
        return torch.cat((sectors, extra + self.types[1:]), dim=2)

    def sequence(self, obs):
        """Block-causal attention. Reset starts a new episode before that frame."""
        x = self.tokens(obs).flatten(1, 2)
        length = x.size(1)
        episode = obs["reset"].long().cumsum(1).repeat_interleave(TOKENS, 1)
        frame = torch.arange(length, device=x.device) // TOKENS
        allowed = (frame[:, None] >= frame[None, :]) & (
            episode[:, :, None] == episode[:, None, :]
        )
        time = (obs["dt"].squeeze(-1) * 10).cumsum(1).repeat_interleave(TOKENS, 1)
        angles = time[:, None, :, None] * self.freq
        cos, sin = angles.cos().to(x.dtype), angles.sin().to(x.dtype)
        for block in self.blocks:
            x = block(x, allowed[:, None], cos, sin)
        return self.norm(x[:, TOKENS - 1 :: TOKENS])

    def forward(self, obs, hidden=None, reset=None):
        """One streaming step or one replay window. Only the last decision is scored."""
        b, t = obs["ego"].shape[:2]
        current = {k: obs[k] for k in FIELDS if k != "reset"}
        if reset is None:
            reset = torch.zeros(b, t, dtype=torch.bool, device=obs["ego"].device)
        current["reset"] = reset
        if hidden is not None:
            current = {k: torch.cat((hidden[k], v), 1) for k, v in current.items()}
        current = {k: v[:, -self.window :] for k, v in current.items()}
        h = self.sequence(current)[:, -1:]
        mu = self.actor(h)
        return {
            "mu": mu,
            "log_std": self.log_std.clamp(-4, 0).expand_as(mu),
            "acceleration": project(mu),
            "value": self.critic(h).squeeze(-1),
            "risk_logit": self.risk(h).squeeze(-1),
            "h_seq": h,
            "h_next": {
                k: v[:, max(0, v.size(1) - self.window + 1) :]
                for k, v in current.items()
            },
        }
