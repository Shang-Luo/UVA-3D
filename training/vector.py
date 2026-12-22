"""Independent simulator instances. Workers hold no policy, gradients or Torch runtime."""

import traceback
from multiprocessing import get_context

import numpy as np


def stack(items):
    return {key: np.concatenate([item[key] for item in items]) for key in items[0]}


class _Slot:
    def __init__(self, index, seed, config, render):
        from .env import Env

        self.env = Env(**config)
        self.index = index
        self.seed = seed
        self.episode = 0
        self.render = render and index == 0
        self.trace = None

    def positions(self):
        return self.env.engine.pos.tolist()

    def reset(self):
        self.current = int(
            np.random.SeedSequence(
                [self.seed, self.index, self.episode]
            ).generate_state(1)[0]
        )
        self.episode += 1
        obs = self.env.reset(self.current)
        self.length = 0
        self.total = 0.0
        self.interventions = 0
        self.stops = self.brakes = self.passed = 0
        if self.render:
            self.trace = {
                "stage": self.env.stage,
                "seed": self.current,
                "routes": [
                    [w.model_dump(mode="json") for w in m.waypoints]
                    for m in self.env.engine.missions
                ],
                "times": [0.0],
                "executed": [],
                "reason": [],
                "scene": self.env.engine.cfg.model_dump(mode="json"),
                "positions": [self.positions()],
            }
        return obs

    def step(self, action):
        obs, rewards, terminated, truncated, info = self.env.step(action)
        self.total += float(rewards.sum())
        self.length += 1
        self.interventions += sum(bool(s) for s in info["reason"])
        self.brakes += info["reason"].count("emergency_brake")
        self.passed += int(info["passed"].sum())
        self.stops += int(
            np.count_nonzero(
                info["valid"] & (np.square(info["command"]).sum(-1) < 0.05**2)
            )
        )
        if self.render:
            self.trace["positions"].append(self.positions())
            self.trace["times"].append(float(info["time"]))
            self.trace["reason"].append(info["reason"])
            self.trace["executed"].append(info["executed"].tolist())
        final = obs if truncated and not terminated else None
        result = trace = None
        if terminated or truncated:
            result = {
                "slot": self.index,
                "seed": self.current,
                "length": self.length,
                "reward": self.total,
                "passed": self.passed,
                "interventions": self.interventions,
                "emergency_brakes": self.brakes,
                "slow_commands": self.stops,
                "blocked": bool(info["blocked"]),
                "success": bool(info["success"]),
                "collision": info["collision"],
                "timeout": bool(info["timeout"]),
                "interrupted": bool(info["interrupted"]),
            }
            trace = self.trace
            if trace:
                trace.update(
                    {
                        k: result[k]
                        for k in ("success", "collision", "interrupted", "timeout")
                    }
                )
            obs = self.reset()
        return obs, rewards, terminated, truncated, info, final, result, trace


def _slot(index, seed, config, render):
    if "lesson" in config:
        from .course.episode import CourseSlot

        return CourseSlot(index, seed, config)
    return _Slot(index, seed, config, render)


def _serve(pipe, indices, seed, config, render):
    try:
        slots = (
            [_slot(i, seed, config, render) for i in indices]
            if config is not None
            else []
        )
        assessment = None
        pipe.send([s.reset() for s in slots])
        while (actions := pipe.recv()) is not None:
            if isinstance(actions, tuple):
                task, *args = actions
                if task == "eval_reset":
                    from .course.episode import AssessmentBatch

                    assessment = AssessmentBatch(*args)
                    pipe.send(assessment.observations())
                elif task == "eval_step" and assessment is not None:
                    pipe.send(assessment.step(*args))
                else:
                    raise ValueError("Unknown validation request")
                continue
            if isinstance(actions, str) and actions == "snapshot":
                pipe.send([s.snapshot() for s in slots])
                continue
            pipe.send([s.step(a) for s, a in zip(slots, actions, strict=True)])
    except (EOFError, BrokenPipeError, KeyboardInterrupt):
        pass
    except Exception:  # noqa: BLE001 - transport worker errors across the process boundary
        pipe.send(RuntimeError("Environment worker failed\n" + traceback.format_exc()))
    finally:
        pipe.close()


class VectorEnv:
    """Synchronous vector stepping with stable (world, aircraft) row order."""

    def __init__(self, count, workers, seed, config, render=False):
        self.count = count
        self.pipes = []
        self.processes = []
        self.slots = []
        try:
            if workers == 0:
                self.slots = [_slot(i, seed, config, render) for i in range(count)]
                rows = [s.reset() for s in self.slots]
            else:
                ctx = get_context("spawn")
                self.groups = np.array_split(np.arange(count), min(count, workers))
                for group in self.groups:
                    parent, child = ctx.Pipe()
                    proc = ctx.Process(
                        target=_serve,
                        args=(child, group.tolist(), seed, config, render),
                        daemon=True,
                    )
                    proc.start()
                    child.close()
                    self.pipes.append(parent)
                    self.processes.append(proc)
                rows = self.receive()
            if config is None:
                return  # Standalone evaluation uses only the worker pool.
            self.obs = stack(rows)
            self.agents = self.obs["ego"].shape[0] // count
            self.size = self.agents * count
            self.reset_mask = np.ones(self.size, dtype=bool)
        except BaseException:
            self.close()
            raise

    @classmethod
    def evaluation(cls, workers):
        return cls(workers, workers, 0, None)

    def receive(self):
        rows = []
        for pipe in self.pipes:
            batch = pipe.recv()
            if isinstance(batch, RuntimeError):
                raise batch
            rows.extend(batch)
        return rows

    def snapshots(self):
        if self.slots:
            return [s.snapshot() for s in self.slots]
        for pipe in self.pipes:
            pipe.send("snapshot")
        return self.receive()

    def step(self, actions):
        actions = actions.reshape(self.count, self.agents, 3)
        if self.slots:
            rows = [s.step(a) for s, a in zip(self.slots, actions, strict=True)]
        else:
            for group, pipe in zip(self.groups, self.pipes):
                pipe.send(actions[group])
            rows = self.receive()
        obs, rewards, term, trunc, infos, finals, episodes, traces = zip(*rows)
        self.obs = stack(obs)
        term = np.repeat(term, self.agents)
        trunc = np.repeat(trunc, self.agents)
        self.reset_mask = term | trunc
        # Policy must bootstrap from the pre-reset measurement only for time limits / outages.
        last = [o for o in finals if o is not None]
        return (
            np.concatenate(rewards),
            term,
            trunc,
            infos,
            stack(last) if last else None,
            [ep for ep in episodes if ep],
            traces[0],
        )

    def close(self):
        for pipe in self.pipes:
            try:
                pipe.send(None)
            except (BrokenPipeError, OSError):
                pass
            pipe.close()
        for proc in self.processes:
            proc.join(timeout=3)
            if proc.is_alive():
                proc.terminate()
                proc.join()
        self.processes.clear()
        self.pipes.clear()

    def __enter__(self):
        return self

    def __exit__(self, *args):
        self.close()
