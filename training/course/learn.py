"""Headless velocity curriculum runner. The legacy PPO optimizer is shared."""

import argparse
import json
import math
import random
from dataclasses import asdict
from pathlib import Path
from time import perf_counter

import numpy as np
import torch

from ..adapter import VELOCITY_SPACE
from ..model import Policy, project
from ..ppo import Rollout, append, optimize
from ..runtime import Logger, configure, policy_load, save
from ..vector import VectorEnv
from .assessment import evaluate, summarize, write
from .progress import State
from .schedule import LESSONS, TOTAL, index_of

FORMAT = "velocity-course-v1"


def parse(argv=None):
    p = argparse.ArgumentParser(
        description="Teacher PointNet + GRU · 速度课程 00–18",
        allow_abbrev=False,
        formatter_class=argparse.ArgumentDefaultsHelpFormatter,
    )
    p.add_argument("--out", type=Path)
    p.add_argument("--device", default="auto")
    p.add_argument("--workers", type=int, default=4)
    p.add_argument("--threads", type=int, default=1)
    p.add_argument(
        "--headless", action="store_true", default=True, help="无渲染，始终启用"
    )
    p.add_argument("--ego", choices=(34, 40), type=int, default=40)
    p.add_argument("--start", default="00", help="首个子课或课号，如 07.2")
    p.add_argument("--until", default="18", help="最后一个子课或课号")
    p.add_argument(
        "--steps",
        type=int,
        default=TOTAL,
        help="累计交互上限，必须是完整 rollout 的整数倍",
    )
    p.add_argument(
        "--extra-budget", type=int, default=0, help="人工复核后追加的累计组预算"
    )
    p.add_argument("--seed", type=int, default=17)
    p.add_argument("--lr", type=float, default=0.0003)
    p.add_argument("--envs", type=int, default=16)
    p.add_argument("--rollout", type=int, default=128)
    p.add_argument("--seq-len", type=int, default=32)
    p.add_argument("--batch-size", type=int, default=16)
    p.add_argument("--epochs", type=int, default=3)
    p.add_argument("--max-steps", type=int, default=600)
    p.add_argument("--eval-every", type=int, default=40960)
    p.add_argument(
        "--layouts", type=int, default=20, help="每种模式的开发集布局数，另加镜像"
    )
    p.add_argument(
        "--save-every", type=int, default=10, help="每 N 次 PPO 更新保存完整断点"
    )
    p.add_argument("--experiment", choices=["T0", "T1", "T2", "T3"], default="T3")
    p.add_argument("--reward", choices=["base", "R1"], default="base")
    p.add_argument("--intervention-cost", type=float, choices=[0.0, 0.02], default=0.0)
    p.add_argument(
        "--audit", action="store_true", help="保存最近更新的采样值、旧概率和动作审计"
    )
    p.add_argument(
        "--isolated",
        action="store_true",
        help="只采指定子课，关闭旧课采样，用于诊断对照",
    )
    p.add_argument("--list", action="store_true")
    warm = p.add_mutually_exclusive_group()
    warm.add_argument(
        "--init", type=Path, help="使用速度 teacher 初始化，重新创建优化器"
    )
    warm.add_argument("--resume", type=Path, help="从本课程 latest.pt 完整续训")
    args = p.parse_args(argv)
    if args.list:
        for l in LESSONS:
            print(
                l.name,
                l.case,
                l.geometry,
                "P" + str(l.field),
                l.guide,
                l.mixture,
                l.primary,
                l.deadline,
            )
        p.exit()
    if args.resume:
        old = torch.load(args.resume, map_location="cpu", weights_only=True)
        if old.get("format") != FORMAT or "cycle" not in old:
            p.error("此文件不是完整速度课程断点")
        fixed = {
            k: v
            for k, v in old["args"].items()
            if k
            not in (
                "out",
                "init",
                "resume",
                "device",
                "workers",
                "threads",
                "audit",
                "steps",
                "until",
                "save_every",
                "extra_budget",
            )
        }
        p.set_defaults(
            **fixed,
            out=args.resume.parent,
            steps=old["args"]["steps"],
            until=old["args"]["until"],
            extra_budget=old["args"]["extra_budget"],
        )
        args = p.parse_args(argv)
        for k, v in fixed.items():
            if getattr(args, k) != v:
                p.error(f"完整续训不能更改 {k}，请用 --init 另开实验")
        if args.steps < old["steps"]:
            p.error("总步数小于已完成步数")
    elif args.out is None:
        args.out = Path("training/runs/velocity")
    if not args.resume and args.out.exists() and any(args.out.iterdir()):
        p.error("请选择新的实验目录或使用 --resume")
    if (
        args.resume
        and args.out.resolve() != args.resume.parent.resolve()
        and args.out.exists()
        and any(args.out.iterdir())
    ):
        p.error("新实验目录必须为空")
    if args.intervention_cost and args.reward != "R1":
        p.error("介入成本只用于 R1")
    if (
        args.workers < 0
        or args.seed < 0
        or args.extra_budget < 0
        or any(
            getattr(args, k) < 1
            for k in (
                "steps",
                "threads",
                "envs",
                "rollout",
                "seq_len",
                "batch_size",
                "epochs",
                "max_steps",
                "eval_every",
                "layouts",
                "save_every",
            )
        )
    ):
        p.error("训练参数范围无效")
    if not math.isfinite(args.lr) or args.lr <= 0 or args.layouts > 10000:
        p.error("invalid lr or layout count")
    if args.rollout % args.seq_len or args.steps % (args.envs * args.rollout):
        p.error("rollout 必须整除为序列，steps 必须是 envs × rollout 的倍数")
    try:
        if index_of(args.start) > index_of(args.until, last=True):
            p.error("起始课必须早于或等于末课")
    except ValueError as e:
        p.error(str(e))
    return args


def initial(args, device):
    policy = Policy(velocity40=args.ego == 40)
    restored = {}
    if args.init or args.resume:
        other, old = policy_load(args.init or args.resume)
        if other.acceleration or other.kind != "teacher":
            raise ValueError("仅可加载速度 teacher，禁止将加速度权重解释成速度")
        params = other.state_dict()
        if not other.velocity40 and args.ego == 40 and args.init:
            params["ego.0.weight"] = torch.nn.functional.pad(
                params["ego.0.weight"], (0, 6)
            )
        elif other.velocity40 != (args.ego == 40):
            raise ValueError("输入维度不匹配")
        policy.load_state_dict(params)
        if args.resume:
            restored = old
    policy.to(device)
    opt = torch.optim.Adam(policy.parameters(), lr=args.lr)
    if restored:
        opt.load_state_dict(restored["optimizer"])
        torch.set_rng_state(restored["rng"])
        if device.type == "cuda" and restored["cuda_rng"] is not None:
            torch.cuda.set_rng_state(restored["cuda_rng"], device)
        random.setstate(restored["python_rng"])
        name, keys, *rest = restored["numpy_rng"]
        np.random.set_state((name, np.array(keys, dtype=np.uint32), *rest))
    return policy, opt, restored


def weights(policy, args, cycle):
    record = {
        "format": FORMAT,
        "model": policy.state_dict(),
        "kind": "teacher",
        "stage": cycle.lesson.name,
        "steps": cycle.steps,
        "reward_version": args.reward,
        "args": {
            k: str(v) if isinstance(v, Path) else v for k, v in vars(args).items()
        },
    }
    if args.ego == 40:
        record["action_space"] = VELOCITY_SPACE
    return record


def checkpoint(policy, opt, args, cycle, sampler):
    name, keys, *rest = np.random.get_state()
    dev = next(policy.parameters()).device
    state = weights(policy, args, cycle)
    state.update(
        optimizer=opt.state_dict(),
        cycle=asdict(cycle),
        rng=torch.get_rng_state(),
        cuda_rng=torch.cuda.get_rng_state(dev) if dev.type == "cuda" else None,
        python_rng=random.getstate(),
        numpy_rng=[name, keys.tolist(), *rest],
        hidden=sampler.hidden.detach().cpu() if sampler else None,
        slots=sampler.vec.snapshots() if sampler else None,
    )
    save(args.out / "latest.pt", state)
    return state


def assess(policy, args, cycle, options, log, pool):
    lesson = cycle.lesson
    folder = args.out / "diagnostics" / f"{lesson.name}-{cycle.steps:09d}"
    log.message(
        f"eval start lesson={lesson.name} layouts={args.layouts} + mirrors, workers={len(pool.pipes)}"
    )
    report = evaluate(
        policy, lesson, options, args.layouts, args.experiment, folder, pool=pool
    )
    anchors = {}
    for name in cycle.retention:
        prev = LESSONS[index_of(name)]
        check = evaluate(
            policy,
            prev,
            options,
            args.layouts,
            args.experiment,
            paired_eval=False,
            pool=pool,
        )
        anchors[name] = check["cases"][prev.case]["groups"]["D"]["success"]
    eligible = args.max_steps == 600 and args.layouts >= 20
    saved = cycle.observe(report, anchors, eligible)
    record = weights(policy, args, cycle)
    for name in saved:
        save(args.out / f"{name}-{lesson.name}.pt", record)
    row = {k: v for k, v in report.items() if k != "rows"}
    row.update(
        steps=cycle.steps,
        streak=cycle.consecutive,
        review=cycle.review,
        anchors=anchors,
        stale=cycle.stale,
        eligible=eligible,
        saved=saved,
        autonomous="best-autonomous-" + lesson.name + ".pt"
        if "autonomous" in cycle.best
        else "尚无自主通过模型",
    )
    append(args.out / "validation.jsonl", [row])
    for case, r in row["cases"].items():
        s = r["groups"][r["primary"]]
        log.message(
            f"eval {lesson.name} {case} {r['primary']} success={s['success']:.3f} crossed={s['crossed']:.3f} "
            f"collision={s['collision']:.3f} timeout={s['timeout']:.3f} parking={s['parking']:.3f} "
            f"streak={cycle.consecutive} review={cycle.review} {row['autonomous']}"
        )
    if cycle.stale >= 3:
        log.message("连续三轮无改善，请查看 diagnostics 中的失败轨迹与配对差异")
    if cycle.consecutive >= 2:
        save(args.out / f"passed-{lesson.name}.pt", record)
        if lesson.name == "18":
            save(args.out / "best.pt", record)


def train(args):
    configure(args.seed, args.threads)
    device = torch.device(
        ("cuda" if torch.cuda.is_available() else "cpu")
        if args.device == "auto"
        else args.device
    )
    policy, opt, state = initial(args, device)
    cycle = (
        State(**state["cycle"])
        if state
        else State(index_of(args.start), next_eval=args.eval_every)
    )
    last = index_of(args.until, last=True)
    options = {
        "ego": args.ego,
        "reward": args.reward,
        "max_steps": args.max_steps,
        "intervention_cost": args.intervention_cost,
    }
    batch = args.envs * args.rollout
    args.out.mkdir(parents=True, exist_ok=True)
    settings = weights(policy, args, cycle)["args"]
    with Logger(args.out) as log:
        config = dict(
            settings,
            device=str(device),
            parameters=sum(p.numel() for p in policy.parameters()),
            reset_optimizer=not bool(args.resume),
            velocity_units="m/s",
            reward_scale=0.01,
        )
        write(args.out / "config.json", config)
        log.message(json.dumps(config, ensure_ascii=False))
        reason = "steps"
        while cycle.steps < args.steps and not cycle.completed and cycle.index <= last:
            lesson = cycle.lesson
            if cycle.steps + batch > lesson.deadline + args.extra_budget:
                reason = "group_budget"
                break
            cfg = {
                "lesson": cycle.index,
                "experiment": args.experiment,
                "options": options,
                "review": cycle.review,
                "snapshots": state.get("slots"),
                "isolated": args.isolated,
            }
            with VectorEnv(args.envs, args.workers, args.seed, cfg) as vec:
                sampler = Rollout(vec, policy, None, device, reward_scale=0.01)
                if state.get("slots"):
                    sampler.hidden = state["hidden"].to(device)
                    vec.reset_mask = np.array(
                        [not s["actions"] for s in state["slots"]]
                    )
                while cycle.steps < args.steps:
                    start = perf_counter()
                    data, episodes, _ = sampler.collect(args.rollout, args.seq_len)
                    lr = opt.param_groups[0]["lr"] = args.lr * (
                        1 - 0.9 * cycle.steps / max(args.steps - batch, 1)
                    )
                    stats = optimize(policy, data, opt, args, device)
                    cycle.steps += batch
                    cycle.updates += 1
                    if args.audit:
                        audit = {
                            k: data[k]
                            for k in (
                                "u",
                                "logp",
                                "value",
                                "initial",
                                "reset",
                                "valid",
                                "ego",
                                "proposed_velocity",
                                "command_velocity",
                                "executed_velocity",
                                "applied_ticks",
                                "platform_ticks",
                                "brake_code",
                                "reward",
                            )
                        }
                        audit["velocity_flu"] = project(data["u"]) * torch.tensor(
                            [2.0, 2.0, 1.0]
                        )
                        save(args.out / "actions.pt", audit)
                    if episodes:
                        append(args.out / "episodes.jsonl", episodes)
                        for mode in "ABCD":
                            records = [ep for ep in episodes if ep["mode"] == mode]
                            if records:
                                append(
                                    args.out / "modes.jsonl",
                                    [
                                        dict(
                                            update=cycle.updates,
                                            mode=mode,
                                            **summarize(records),
                                        )
                                    ],
                                )
                    log.log(
                        dict(
                            steps=cycle.steps,
                            lesson=lesson.name,
                            updates=cycle.updates,
                            lr=lr,
                            reward=float(data["reward"].mean()),
                            episodes=len(episodes),
                            steps_per_s=batch / (perf_counter() - start),
                            **stats,
                        )
                    )
                    exhausted = (
                        cycle.steps + batch > lesson.deadline + args.extra_budget
                    )
                    stop = cycle.steps >= args.steps
                    check = cycle.steps >= cycle.next_eval or stop or exhausted
                    if check:
                        assess(policy, args, cycle, options, log, vec)
                        cycle.next_eval = cycle.steps + args.eval_every
                    passed = cycle.consecutive >= 2
                    if stop or exhausted or passed:
                        save(
                            args.out / f"final-{lesson.name}.pt",
                            weights(policy, args, cycle),
                        )
                    if passed:
                        cycle.promote(args.eval_every)
                        state = checkpoint(policy, opt, args, cycle, None)
                        reason = (
                            "passed"
                            if cycle.completed or cycle.index > last
                            else "steps"
                        )
                        break
                    if check or cycle.updates % args.save_every == 0:
                        state = checkpoint(policy, opt, args, cycle, sampler)
                    if exhausted:
                        reason = "group_budget"
                        break
                    if cfg["review"] != cycle.review:
                        break
            if reason == "group_budget":
                break
        write(
            args.out / "status.json",
            dict(reason=reason, **asdict(cycle), lesson=cycle.lesson.name),
        )
        log.message(f"stop={reason} steps={cycle.steps} lesson={cycle.lesson.name}")
    return cycle


def main(argv=None):
    train(parse(argv))
