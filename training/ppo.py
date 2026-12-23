"""On-policy collection, recurrent minibatches and validation-driven curriculum."""

import json
import sys
from dataclasses import asdict, dataclass
from pathlib import Path
from time import perf_counter

import numpy as np
import torch
from torch.nn.utils import clip_grad_norm_
from tqdm import tqdm

from .adapter import ACTION_SPACE, OBS_KEYS
from .attention import AttentionPolicy, FIELDS
from .curriculum import STAGES
from .env import COLLISION_REWARD
from .losses import DistillLoss, advantages, ppo_loss, risk_targets
from .model import Policy, distribution, project
from .runtime import Logger, configure, policy_load, save, save_intermediate, tensor_obs
from .vector import VectorEnv

LABELS = ("mu", "log_std", "z_lidar", "h_seq", "risk_logit")


def single(obs, device):
    return {k: v[:, None] for k, v in tensor_obs(obs, device).items()}


def segments(x, length):
    """[aircraft, time, ...] -> [aircraft * chunks, length, ...]."""
    return x.reshape(-1, length, *x.shape[2:])


class Rollout:
    def __init__(self, vec, policy, teacher, device, bar=None):
        self.vec, self.policy, self.teacher, self.device = vec, policy, teacher, device
        self.bar = bar
        self.attention = isinstance(policy, AttentionPolicy)
        self.hidden = (
            None
            if self.attention
            else torch.zeros(1, vec.size, policy.hidden_size, device=device)
        )
        self.teacher_hidden = None

    @torch.no_grad()
    def collect(self, steps, length):
        v, device = self.vec, self.device
        buffer, chunks, endpoints, episodes = {}, [], [], []
        prefix = self.hidden
        replay = None
        self.policy.eval()
        for t in range(steps):
            if not self.attention and t % length == 0:
                chunks.append(self.hidden[0].cpu())
            obs = single(v.obs, device)
            reset = torch.as_tensor(v.reset_mask, device=device)[:, None]
            out = self.policy(obs, self.hidden, reset)
            self.hidden = out["h_next"]
            dist = distribution(out)
            u = dist.sample()
            old = {
                **v.obs,
                "reset": v.reset_mask,
                "u": u[:, 0],
                "logp": dist.log_prob(u)[:, 0],
                "value": out["value"][:, 0],
            }
            if self.teacher is not None:
                labels = self.teacher(obs, self.teacher_hidden, reset)
                self.teacher_hidden = labels["h_next"]
                old.update({"T_" + k: labels[k][:, 0] for k in LABELS})
            reward, term, trunc, infos, final, results, trace = v.step(
                project(u[:, 0]).cpu().numpy()
            )
            if self.bar is not None:
                self.bar.update(v.count)
            episodes.extend(results)
            if trace is not None:
                replay = trace
            if final is not None:
                ids = torch.from_numpy(np.flatnonzero(trunc & ~term))
                # Advance a copy of this episode's memory, never the new episode's.
                last = self.policy(
                    single(final, device),
                    {
                        k: x.index_select(0, ids.to(device))
                        for k, x in self.hidden.items()
                    }
                    if self.attention
                    else self.hidden.index_select(1, ids.to(device)),
                )
                endpoints.append((ids, t, last["value"][:, 0].cpu()))
            old.update(
                reward=reward,
                term=term,
                intervention=np.array([any(i["reason"]) for i in infos]),
                acceleration=np.concatenate([i["executed"] for i in infos]),
                trunc=trunc,
                valid=np.concatenate([i["valid"] for i in infos]),
                hit=np.concatenate([i["collided"] for i in infos]),
            )
            # Keep rollouts on CPU; only sampled sequences occupy accelerator memory.
            for k, x in old.items():
                x = torch.as_tensor(x)
                if k not in buffer:
                    buffer[k] = torch.empty(v.size, steps, *x.shape[1:], dtype=x.dtype)
                buffer[k][:, t].copy_(x)

        last = self.policy(
            single(v.obs, device),
            self.hidden,
            torch.as_tensor(v.reset_mask, device=device)[:, None],
        )
        following = torch.cat([buffer["value"][:, 1:], last["value"].cpu()], 1)
        for ids, t, values in endpoints:
            following[ids, t] = values
        # Keep the critic target near unit scale despite the -100 crash cost.
        # Raw rewards remain available for logging and trajectory comparisons.
        adv, buffer["returns"] = advantages(
            buffer["reward"] / abs(COLLISION_REWARD),
            buffer["value"],
            following,
            buffer["term"],
            buffer["trunc"],
        )
        used = adv[buffer["valid"]]
        if used.numel():
            adv = (adv - used.mean()) / used.std(unbiased=False).clamp_min(1e-8)
        buffer["adv"] = adv.masked_fill(~buffer["valid"], 0)
        buffer["risk"], buffer["risk_mask"] = risk_targets(
            buffer["hit"], buffer["term"] | buffer["trunc"]
        )
        if self.attention:
            return window_data(buffer, prefix, self.policy.window), episodes, replay
        data = {k: segments(x, length) for k, x in buffer.items()}
        data["initial"] = torch.stack(chunks, 1).flatten(0, 1)
        return data, episodes, replay


def window_data(buffer, prefix, window):
    """Keep one raw copy per frame. Unfold produces views, never K copies."""
    views = {}
    for k in FIELDS:
        frames = buffer[k]
        if prefix is not None:
            frames = torch.cat((prefix[k].cpu(), frames), 1)
        pad = window - 1 + buffer[k].size(1) - frames.size(1)
        if pad:
            # The first observation after padding always has reset=True.
            frames = torch.cat(
                (frames.new_zeros(frames.size(0), pad, *frames.shape[2:]), frames), 1
            )
        views[k] = frames.unfold(1, window, 1).movedim(-1, 2)
    return {k: v for k, v in buffer.items() if k not in FIELDS} | {"windows": views}


def minibatches(data, batch_size, device):
    if "windows" in data:
        indices = data["valid"].nonzero()
        for ids in torch.randperm(len(indices)).split(batch_size):
            if not len(ids):
                continue
            row, step = indices[ids].unbind(1)
            batch = {k: v[row, step].to(device) for k, v in data["windows"].items()}
            batch.update(
                {
                    k: v[row, step, None].to(device)
                    for k, v in data.items()
                    if k != "windows"
                }
            )
            yield batch
        return
    for ids in torch.randperm(len(data["valid"])).split(batch_size):
        if data["valid"][ids].any():
            yield {k: v.index_select(0, ids).to(device) for k, v in data.items()}


def forward(policy, batch):
    # Rewards, event flags, returns and teacher targets belong to the loss only.
    if isinstance(policy, AttentionPolicy):
        return policy(
            {k: batch[k] for k in FIELDS if k != "reset"}, reset=batch["reset"]
        )
    obs = {key: batch[key] for key in OBS_KEYS}
    return policy(obs, batch["initial"].unsqueeze(0), batch["reset"])


def warmup_critic(policy, data, opt, args, device):
    """Fit only the value head before the first online student actor update."""
    for _ in range(args.warmup_epochs):
        for batch in minibatches(data, args.batch_size, device):
            with torch.no_grad():
                features = forward(policy, batch)["h_seq"]
            error = policy.critic(features).squeeze(-1) - batch["returns"]
            loss = error[batch["valid"]].square().mean()
            opt.zero_grad(set_to_none=True)
            loss.backward()
            clip_grad_norm_(policy.critic.parameters(), 0.5, error_if_nonfinite=True)
            opt.step()


def optimize(policy, data, opt, args, device, objective=None, coefficient=0.0):
    policy.train()
    stats = dict.fromkeys(
        ("loss", "policy", "value", "entropy", "risk", "kl", "distill", "grad_norm"),
        0.0,
    )
    samples = updates = 0
    stopped = False
    for _ in range(args.epochs):
        for b in minibatches(data, args.batch_size, device):
            out = forward(policy, b)
            losses = ppo_loss(
                out,
                b["u"],
                b["logp"],
                b["adv"],
                b["returns"],
                b["valid"],
                b["risk"],
                b["risk_mask"],
            )
            if losses["kl"].item() > 0.02:
                stopped = True
                break
            if objective is not None and coefficient > 0:
                labels = {k: b["T_" + k] for k in LABELS}
                kd = objective(out, labels, b["valid"], b["lidar_mask"].any(-1))
                losses["distill"] = kd["loss"]
                losses["loss"] = losses["loss"] + coefficient * kd["loss"]
            opt.zero_grad(set_to_none=True)
            losses["loss"].backward()
            losses["grad_norm"] = clip_grad_norm_(
                opt.param_groups[0]["params"], 0.5, error_if_nonfinite=True
            )
            opt.step()
            n = int(b["valid"].sum())
            samples += n
            updates += 1
            for k, v in losses.items():
                stats[k] += float(v.detach()) * n
        if stopped:
            break
    return {k: v / max(samples, 1) for k, v in stats.items()} | {
        "minibatches": updates,
        "kl_stop": stopped,
    }


def learner(args, device):
    state = {}
    if args.resume or args.init:
        policy, state = policy_load(args.resume or args.init, device)
    else:
        if args.kind == "attention":
            policy = AttentionPolicy(
                args.window, args.width, args.layers, args.heads
            ).to(device)
        else:
            policy = Policy(args.kind).to(device)
    if not isinstance(policy, AttentionPolicy) and args.rollout % args.seq_len:
        raise ValueError("rollout must be divisible by seq_len for recurrent models")
    teacher = objective = teacher_id = None
    params = list(policy.parameters())
    if args.teacher:
        teacher, teacher_state = policy_load(args.teacher, device)
        if policy.kind != "student" or teacher.kind != "teacher":
            raise ValueError(
                "Online distillation needs a student --init and a full --teacher"
            )
        from .trajectories import checkpoint_id

        teacher_id = checkpoint_id(args.teacher)
        if state.get("teacher_sha256") and state["teacher_sha256"] != teacher_id:
            raise ValueError("Use the same frozen teacher as in the student checkpoint")
        teacher.requires_grad_(False)
        objective = DistillLoss(
            risk_weight=0.1 if teacher_state.get("risk_ok") else 0.0
        ).to(device)
        if "projections" in state:
            objective.load_state_dict(state["projections"])
        params.extend(objective.parameters())
    opt = torch.optim.Adam(params, lr=args.lr)
    if args.resume:
        if "optimizer" not in state:
            raise ValueError("Use --init for a non-PPO checkpoint")
        if bool(args.teacher) != ("projections" in state):
            raise ValueError("Resume with the same --teacher setting")
        opt.load_state_dict(state["optimizer"])
        torch.set_rng_state(state["rng"])
        if device.type == "cuda" and state.get("cuda_rng") is not None:
            torch.cuda.set_rng_state(state["cuda_rng"], device)
    return policy, opt, teacher, objective, teacher_id, state if args.resume else {}


def append(path, rows):
    with path.open("a", encoding="utf8") as f:
        for row in rows:
            print(json.dumps(row, ensure_ascii=False, allow_nan=False), file=f)


@dataclass
class Progress:
    stage: str
    next_eval: int
    steps: int = 0
    update: int = 0
    stage_steps: int = 0
    consecutive: int = 0
    best: tuple | None = None
    lowest_loss: float | None = None

    @classmethod
    def restore(cls, args, state):
        if not state:
            return cls(args.stage, args.eval_every)
        progress = cls(**{k: state[k] for k in cls.__annotations__ if k in state})
        if progress.steps >= args.steps:
            raise ValueError("--steps must exceed the saved step count")
        keys = ("eval_seed", "eval_episodes", "max_steps", "delay", "drop", "blackout")
        if progress.stage not in STAGES:
            raise ValueError("不支持的课程阶段")
        if any(getattr(args, k) != state["args"][k] for k in keys):
            # A new benchmark cannot form a consecutive pair with the old one.
            progress.consecutive, progress.best = 0, None
            progress.lowest_loss = None
        if args.eval_every != state["args"]["eval_every"]:
            progress.next_eval = progress.steps + args.eval_every
        return progress

    def validate(self, policy, config, args, device, log):
        from .evaluate import evaluate

        started = perf_counter()
        metrics = evaluate(
            policy.eval(),
            episodes=args.eval_episodes,
            seed=args.eval_seed,
            device=str(device),
            progress=show_progress(args),
            **config,
        )
        row = dict(
            steps=self.steps,
            stage=self.stage,
            unshielded=True,
            action_space=ACTION_SPACE,
            seconds=perf_counter() - started,
            **metrics,
        )
        append(args.out / "validation.jsonl", [row])
        log.message("validation " + json.dumps(row, ensure_ascii=False))
        score = (
            metrics["success_rate"],
            -metrics["collision_rate"],
            metrics["mean_return"],
        )
        improved = self.best is None or score > self.best
        if improved:
            self.best = score
        self.consecutive = (
            self.consecutive + 1 if score[0] >= 0.90 and score[1] >= -0.05 else 0
        )
        while self.next_eval <= self.steps:
            self.next_eval += args.eval_every
        return improved, bool(metrics["risk_ok"])

    def advance(self, interval):
        self.stage = STAGES[STAGES.index(self.stage) + 1]
        self.consecutive = self.stage_steps = 0
        self.best = None
        self.lowest_loss = None
        self.next_eval = self.steps + interval


def run_update(collector, opt, objective, args, progress, log):
    start = perf_counter()
    batch = args.envs * args.rollout
    fraction = min(progress.steps / max(args.steps - batch, 1), 1.0)
    lr = opt.param_groups[0]["lr"] = args.lr * (1 - 0.9 * fraction)
    coeff = 0.2 * (1 - fraction) if objective is not None else 0.0
    data, episodes, trace = collector.collect(args.rollout, args.seq_len)
    sampled = perf_counter()
    policy, device = collector.policy, collector.device
    if progress.update == 0 and policy.kind == "student" and args.init:
        warmup_critic(policy, data, opt, args, device)
    stats = optimize(policy, data, opt, args, device, objective, coeff)
    trained = perf_counter()
    progress.steps += batch
    progress.stage_steps += batch
    progress.update += 1
    if episodes:
        append(
            args.out / "episodes.jsonl",
            (
                dict(update=progress.update, stage=progress.stage, **ep)
                for ep in episodes
            ),
        )
    if trace:
        from .replay import save_replay

        save_replay(trace, args.out / "replay.html")
    log.log(
        dict(
            update=progress.update,
            stage=progress.stage,
            steps=progress.steps,
            lr=lr,
            distill_weight=coeff,
            **stats,
            action_space=ACTION_SPACE,
            interventions=int(data["intervention"].sum()),
            mean_accel_mps2=float(
                data["acceleration"].norm(dim=-1).sum()
                / data["valid"].sum().clamp_min(1)
            ),
            reward=float(data["reward"].mean()),
            episodes=len(episodes),
            successes=sum(ep["success"] for ep in episodes),
            collisions=sum(bool(ep["collision"]) for ep in episodes),
            sample_s=sampled - start,
            learn_s=trained - sampled,
            steps_per_s=batch / (trained - start),
        )
    )
    if collector.bar is not None:
        collector.bar.set_postfix(
            update=progress.update, loss=stats["loss"], stage_steps=progress.stage_steps
        )
    # PPO can skip every minibatch on KL stop. Its placeholder zero is not a loss.
    return stats["loss"] if stats["minibatches"] else None


def show_progress(args):
    return args.progress == "on" or (args.progress == "auto" and sys.stderr.isatty())


def train(args):
    configure(args.seed, args.threads)
    device = torch.device(
        ("cuda" if torch.cuda.is_available() else "cpu")
        if args.device == "auto"
        else args.device
    )
    policy, opt, teacher, objective, teacher_id, state = learner(args, device)
    progress = Progress.restore(args, state)
    settings = {k: str(v) if isinstance(v, Path) else v for k, v in vars(args).items()}
    settings.update(
        kind=policy.kind,
        device=str(device),
        stage=progress.stage,
        action_space=ACTION_SPACE,
        unshielded=True,
        stages=STAGES,
    )
    if isinstance(policy, AttentionPolicy):
        settings.update(policy.config)
    faults = {"delay": args.delay, "drop": args.drop, "blackout": args.blackout}
    batch = args.envs * args.rollout
    remaining = (args.steps - progress.steps + batch - 1) // batch
    with (
        Logger(args.out) as log,
        tqdm(
            total=progress.steps + remaining * batch,
            initial=progress.steps,
            unit="step",
            dynamic_ncols=True,
            disable=not show_progress(args),
        ) as bar,
    ):
        log.message(json.dumps(settings, ensure_ascii=False))
        (args.out / "config.json").write_text(
            json.dumps(settings, indent=2), encoding="utf8"
        )
        while progress.steps < args.steps:
            bar.set_description(f"PPO {progress.stage}")
            config = dict(
                stage=progress.stage,
                max_steps=args.max_steps,
                **faults,
            )
            if args.curriculum and progress.stage_steps >= args.stage_budget:
                log.message(
                    f"Review stage {progress.stage} before increasing --stage-budget"
                )
                break
            with VectorEnv(
                args.envs, args.workers, args.seed + progress.steps, config, args.render
            ) as vec:
                collector = Rollout(vec, policy, teacher, device, bar)
                while progress.steps < args.steps:
                    loss = run_update(collector, opt, objective, args, progress, log)
                    new_low = loss is not None and (
                        progress.lowest_loss is None or loss < progress.lowest_loss
                    )
                    if new_low:
                        progress.lowest_loss = loss
                    budget = (
                        args.curriculum and progress.stage_steps >= args.stage_budget
                    )
                    improved = passed = risk_ok = False
                    if args.eval_episodes and (
                        progress.steps >= progress.next_eval
                        or progress.steps >= args.steps
                        or budget
                    ):
                        improved, risk_ok = progress.validate(
                            policy, config, args, device, log
                        )
                        passed = args.curriculum and progress.consecutive >= 2
                    state = dict(
                        action_space=ACTION_SPACE,
                        kind=policy.kind,
                        attention_config=getattr(policy, "config", None),
                        model=policy.state_dict(),
                        optimizer=opt.state_dict(),
                        **asdict(progress),
                        update_loss=loss,
                        risk_ok=risk_ok,
                        rng=torch.get_rng_state(),
                        cuda_rng=torch.cuda.get_rng_state(device)
                        if device.type == "cuda"
                        else None,
                        args=settings,
                    )
                    if objective is not None:
                        state.update(
                            projections=objective.state_dict(),
                            teacher_sha256=teacher_id,
                        )
                    if new_low:
                        save(args.out / f"min-loss-{progress.stage}.pt", state)
                    if improved:
                        save(args.out / "best.pt", state)
                        save(args.out / f"best-{progress.stage}.pt", state)
                    # Capture the outgoing stage before latest.pt advances for resume.
                    if passed or budget or progress.steps >= args.steps:
                        reason = "passed" if passed else "budget" if budget else "steps"
                        save(
                            args.out / f"final-{progress.stage}.pt",
                            dict(state, stage_end=reason),
                        )
                        log.message(
                            f"Saved final-{progress.stage}.pt at {progress.steps} ({reason})"
                        )
                    else:
                        save_intermediate(args.out, state, args.keep_intermediate)
                    complete = passed and progress.stage == STAGES[-1]
                    if passed and not complete:
                        progress.advance(args.eval_every)
                        state.update(
                            **asdict(progress), risk_ok=False, update_loss=None
                        )
                        log.message(
                            f"Advancing to {progress.stage} at step {progress.steps}"
                        )
                    save(args.out / "latest.pt", state)
                    if args.save_every and progress.update % args.save_every == 0:
                        save(args.out / f"step-{progress.steps}.pt", state)
                    if complete:
                        log.message("All curriculum stages passed")
                        return
                    if passed:
                        break
                    if budget:
                        log.message(
                            f"Stage {progress.stage} needs review at {progress.stage_steps} steps"
                        )
                        return
