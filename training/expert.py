"""Closed-loop demonstrations from the built-in beacon navigator."""

import numpy as np

from backend.beacon import Navigator, Signal
from backend.engine import MAX_ACCEL, limited
from backend.geometry import REST_HEIGHT

from .adapter import OBS_KEYS
from .env import Env


def tracking_action(target, velocity, rotation):
    """Engine's velocity servo sampled once per policy decision, ENU -> FLU."""
    acceleration = limited(4.0 * (target - velocity)[None], MAX_ACCEL)
    return (acceleration @ rotation).astype(np.float32)


def demonstrate(env: Env, seed: int, noise_std=0.0):
    """Return a single [aircraft, time, ...] shard only on mission success."""
    if env.delay or env.drop or env.blackout:
        raise ValueError("Expert collection requires synchronous sensor packets")
    rng = np.random.default_rng([seed, 23])
    obs = env.reset(seed)
    engine = env.engine
    nav = None
    rows = []
    switched = False
    while True:
        action = np.zeros((1, 3), np.float32)
        if env.valid[0]:
            drone = engine.control_state()["drones"][0]
            signal = Signal(**drone["beacon"])
            scan = drone["sensors"]["lidar"]
            if nav is None:
                # A platform-controlled landing/takeoff breaks relative odometry.
                nav = Navigator(
                    engine.cfg.cruise,
                    REST_HEIGHT,
                    engine.cfg.ceiling.limit - engine.pos[0, 2],
                )
            elif switched:
                nav.lock(signal)
            nav.fix(signal, env.time)
            if scan["time"] == env.time:
                nav.scan(np.asarray(scan["points"]).reshape(-1, 3))
            nav.fly(signal, env.time)
            if nav.phase == "blocked":
                return None, "planner_blocked"
            action = tracking_action(
                nav.velocity, engine.vel[0], env.states[0].rotation
            )
        else:
            nav = None

        # Keep automatic frames for recurrent context, never as imitation targets.
        # Perturb only the behavior, never the supervised target. At the next
        # observation the expert must correct the resulting tracking error.
        behavior = action
        if noise_std and env.valid[0]:
            noise = rng.normal(0, noise_std, action.shape)
            behavior = limited(action + noise, MAX_ACCEL).astype(np.float32)
        next_obs, _, term, trunc, info = env.step(behavior)
        rows.append(
            dict(
                **obs,
                action=action,
                behavior=behavior,
                valid=info["valid"],
                reset=np.array([not rows]),
            )
        )
        obs = next_obs
        switched = bool(info["switched"][0])
        if term or trunc:
            if not info["success"]:
                return None, info["collision"] or (
                    "blocked" if info["blocked"] else "timeout"
                )
            keys = (*OBS_KEYS, "action", "behavior", "valid", "reset")
            return {k: np.stack([r[k] for r in rows], axis=1) for k in keys}, "success"


def collect_episode(task):
    """Worker owns both the simulator and shard; return only small metadata."""
    directory, stage, seed, max_steps, noise_std = task
    arrays, result = demonstrate(Env(stage=stage, max_steps=max_steps), seed, noise_std)
    row = {"stage": stage, "seed": seed, "result": result}
    if arrays is not None:
        name = f"{stage}-{seed}.npz"
        np.savez_compressed(directory / name, **arrays)
        row.update(file=name, steps=int(arrays["valid"].sum()))
    return row
