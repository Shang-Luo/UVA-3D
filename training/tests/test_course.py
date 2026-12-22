"""Physics, withheld observations, curriculum and model-selection contracts."""

import io
import json
import tempfile
import unittest
from collections import Counter
from contextlib import redirect_stdout
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

import numpy as np
import torch

from backend.catalog import Request
from backend.flight import Flight, Network
from backend.geometry import REACH
from backend.parallel import policy_bytes
from backend.problems import builtin
from training.adapter import OBS_KEYS, VELOCITY_SPACE
from training.brake import Brake
from training.course.assessment import evaluate, passes, score
from training.course.episode import Episode, reward_terms
from training.course.learn import parse, train
from training.course.maps import Crossing, build, wall_points
from training.course.progress import State
from training.course.schedule import (
    BLIND,
    DEV,
    FIELDS,
    LESSONS,
    PLATFORM,
    TASKS,
    TOTAL,
    episode_spec,
    index_of,
)
from training.model import Policy, distribution
from training.ppo import Rollout, forward
from training.runtime import configure, policy_load
from training.vector import VectorEnv


def lesson(name):
    return LESSONS[index_of(name)]


def make(name, mode, mirror=False, **kwargs):
    l = lesson(name)
    return Episode((l, l.case, DEV, mirror, mode, "test"), **kwargs)


class CourseTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        configure(17, 1)

    def test_original_missions_and_sealed_geometry(self):
        self.assertEqual(TOTAL, 10240000)
        self.assertEqual({l.number for l in LESSONS}, set(range(19)))
        for l in LESSONS:
            for case in TASKS if l.case == "mixed" else [l.case]:
                p, indices = build(l, case, DEV, False, "D")
                self.assertFalse(indices)
                guided, aux = build(l, case, DEV, False, "B")
                self.assertEqual(guided.obstacles, p.obstacles)
                self.assertEqual(
                    [w for i, w in enumerate(guided.waypoints) if i not in aux],
                    p.waypoints,
                )
                if l.official:
                    self.assertEqual(p, builtin(case, DEV))
                if case == "mission":
                    self.assertEqual(p.waypoints, builtin(case, DEV).waypoints)
                width, end = FIELDS[l.field]
                if case not in ("wall", "straight"):
                    width = 12.2 if case == "container_portal" else 13
                walls = [o for o in p.obstacles if o.id.startswith("boundary-")]
                self.assertEqual(len(walls), 4)
                for o in walls:
                    if not o.x:
                        self.assertAlmostEqual(o.w, -2 * p.start[0] + 2 * end + 1)
                        self.assertAlmostEqual(abs(o.y), width / 2 + 0.25)
                    else:
                        self.assertAlmostEqual(abs(o.x), -p.start[0] + end + 0.25)
                        self.assertAlmostEqual(o.d, width)
                    self.assertEqual(o.h, p.ceiling + 0.5)
                    self.assertEqual(o.z, 0)

    def test_mirrors_withdrawal_and_no_observation_leak(self):
        self.assertEqual(
            wall_points(SimpleNamespace(x=0.0, y=1.0, d=6.8), None),
            [(-2, -3.75, 2.5), (2, -3.75, 2.5)],
        )
        self.assertEqual(len(make("04", "B").aux), 1)
        self.assertEqual(len(make("05", "D").aux), 0)
        a, b, c, d = [make("02", m) for m in "ABCD"]
        self.assertEqual(len(a.aux), 2)
        for key in OBS_KEYS:
            np.testing.assert_array_equal(a.obs[key], b.obs[key])
            np.testing.assert_array_equal(c.obs[key], d.obs[key])
            if key != "beacon":
                np.testing.assert_array_equal(a.obs[key], c.obs[key])
        self.assertEqual(set(a.obs), set(OBS_KEYS))
        self.assertEqual(a.obs["ego"].shape, (1, 40))
        self.assertEqual(a.obs["lidar"].shape, (1, 594, 4))
        mirror = make("02", "B", True)
        for w, m in zip(b.scene.waypoints, mirror.scene.waypoints):
            self.assertEqual(w.position[1], -m.position[1])
        self.assertEqual(b.scene.obstacles[0].y, -mirror.scene.obstacles[0].y)

    def test_sampling_split_and_controls(self):
        for i, l in enumerate(LESSONS[:-1]):
            specs = [episode_spec(i, 17, 0, j, isolated=True) for j in range(100)]
            self.assertEqual(
                Counter(s[4] for s in specs), Counter(dict(zip("ABCD", l.mixture)))
            )
            self.assertTrue(
                all(s[2] >= 10000000 > max(DEV, BLIND, PLATFORM) for s in specs)
            )
            self.assertEqual(sum(s[3] for s in specs), 50)
        for review, counts in [(False, (70, 20, 10)), (True, (50, 40, 10))]:
            specs = [episode_spec(index_of("09"), 17, 0, j, review) for j in range(100)]
            self.assertEqual(
                Counter(s[-1] for s in specs),
                dict(zip(("current", "review", "basic"), counts)),
            )
            self.assertTrue(all(s[4] == "D" for s in specs if s[-1] == "review"))
        self.assertEqual(
            Counter(episode_spec(index_of("18"), 17, 0, j)[1] for j in range(100)),
            dict.fromkeys(TASKS, 10),
        )

    def test_guard_directional_hysteresis_and_real_stop(self):
        guard = Brake()

        def probe(v, point):
            body = np.array(v, dtype=float)
            return guard.apply(
                body, SimpleNamespace(points=np.array([point]), velocity=body)
            )[1]

        self.assertTrue(probe([1, 0, 0], [1, 0, 0]))
        self.assertFalse(probe([-1, 0, 0], [1, 0, 0]))
        self.assertFalse(probe([1, 0, 0], [0.2, REACH + 0.08, 0]))
        self.assertTrue(probe([0, 0, 1], [0, 0, 1]))
        self.assertFalse(probe([0, 0, -1], [0, 0, 1]))
        self.assertEqual(
            guard.apply(
                np.array([1, 0, 0]),
                SimpleNamespace(
                    points=np.array([[REACH + 0.1, 0.0, 0.0]]), velocity=np.zeros(3)
                ),
            )[1],
            "near_rest",
        )
        for m in ("C", "D"):
            env = make("09", m, max_steps=100)
            for _ in range(100):
                _, r, end, cut, info = env.step([[0.82, 0, 0]])
                if end or cut:
                    break
            row = env.result(info)
            if m == "D":
                self.assertEqual(r[0], -100)
                self.assertEqual(row["modified"], 0)
                self.assertEqual(row["collision"], "obstacle")
            else:
                self.assertTrue(row["parked"] and row["dependent"])
                self.assertGreater(row["changed"], 0)
                self.assertEqual(row["collision"], "")

    def test_passage_needs_correct_opening_and_rear_clearance(self):
        p = builtin("gate_one", DEV)
        c = Crossing(p)
        gate = c.planes[0]
        for y in (5, (gate.low + gate.high) / 2):
            c.update(np.array([-1, y, 2.5]), np.array([0.5, y, 2.5]))
            self.assertEqual(c.passed, 0)
            c.update(np.array([0.5, y, 2.5]), np.array([2, y, 2.5]))
            self.assertEqual(c.passed, int(y != 5))

    def test_ppo_samples_and_resume_by_action_prefix(self):
        config = {
            "lesson": index_of("02"),
            "experiment": "T3",
            "review": False,
            "options": {"max_steps": 6},
        }
        net = Policy(velocity40=True)
        self.assertEqual(sum(p.numel() for p in net.parameters()), 221576)
        with VectorEnv(2, 0, 17, config) as v:
            batch, _, _ = Rollout(v, net, None, "cpu", reward_scale=0.01).collect(4, 2)
            torch.testing.assert_close(
                distribution(forward(net, batch)).log_prob(batch["u"]), batch["logp"]
            )
            archive = v.snapshots()
            with VectorEnv(2, 1, 17, {**config, "snapshots": archive}) as resumed:
                for _ in range(4):
                    for key in OBS_KEYS:
                        np.testing.assert_array_equal(v.obs[key], resumed.obs[key])
                    act = np.ones((2, 3), dtype=np.float32) * 0.2
                    self.assertEqual(v.step(act)[5], resumed.step(act)[5])

    def test_r1_stationary_not_sideways_or_at_control_transfer(self):
        env = make("09", "D", max_steps=40, reward="R1")
        for _ in range(31):
            env.step([[0.0, 0.0, 0.0]])
        self.assertLess(env.terms["stall"], 0)
        previous = env.terms["stall"]
        for _ in range(6):
            env.step([[0.0, 1.0, 0.0]])
        self.assertGreater(env.terms["stall"], previous - 0.30)
        a = np.zeros(3)
        terms = reward_terms(
            None,
            None,
            a,
            a,
            1,
            range(3),
            False,
            False,
            True,
            [0, 1],
            3,
            "R1",
            0.0,
            False,
        )
        self.assertEqual(terms, {"finish": 30.0, "guide": 4.0})

    def test_off_velocity_matches_replay_and_parallel_worker(self):
        model = Policy(velocity40=True)
        buf = io.BytesIO()
        torch.save(
            {
                "kind": "teacher",
                "model": model.state_dict(),
                "action_space": VELOCITY_SPACE,
            },
            buf,
        )
        net = Network(io.BytesIO(policy_bytes(Network(io.BytesIO(buf.getvalue())))))
        e = make("09", "D")
        f = Flight(
            ("wall", DEV),
            Request(algorithm="test", scope="wall", safety=False, rate_limit=False),
            {},
            net,
        )
        memory = None
        for _ in range(10):
            for key in OBS_KEYS:
                np.testing.assert_array_equal(e.obs[key], f.observation[key])
            control, memory, _ = net.predict(e.obs, memory)
            with patch.object(e.brake, "apply", side_effect=AssertionError):
                _, _, _, _, info = e.step(control)
            f.advance()
            self.assertEqual(info["modified"], 0.0)
            np.testing.assert_array_equal(e.engine.pos, f.engine.pos)
            np.testing.assert_allclose(
                e.obs["ego"][0, 22:25],
                info["executed"][0] @ e.states[0].rotation / 3,
                atol=1e-6,
            )
            self.assertEqual(info["applied_ticks"], 20)

    def test_parallel_assessment_keeps_training_state_and_results(self):
        model = Policy(velocity40=True)
        opts = {"max_steps": 3, "ego": 40}
        cfg = {"lesson": 0, "options": opts, "experiment": "T3", "review": False}
        local = evaluate(model, lesson("04"), opts, layouts=1)
        with VectorEnv(3, 3, 17, cfg) as pool, tempfile.TemporaryDirectory() as d:
            pool.step(np.ones((3, 3), np.float32) * 0.1)
            before = pool.snapshots()
            parallel = evaluate(
                model, lesson("04"), opts, layouts=1, pool=pool, out=Path(d)
            )
            self.assertEqual(before, pool.snapshots())
            self.assertEqual(local, parallel)
            self.assertEqual(len(list(Path(d).glob("*failure.json"))), 4)
            pool.step(np.ones((3, 3), np.float32) * 0.1)
            self.assertTrue(all(len(s["actions"]) == 2 for s in pool.snapshots()))

    def test_velocity_off_hits_ceiling_without_hidden_braking(self):
        for ego in (34, 40):
            env = make("00", "D", ego=ego)
            for _ in range(60):
                _, _, end, cut, info = env.step([[0, 0, 1]])
                self.assertEqual(info["modified"], 0)
                if end or cut:
                    break
            row = env.result(info)
            self.assertEqual(row["collision"], "ceiling")
            self.assertEqual(row["rejected"], 1)
            self.assertFalse(row["success"])

    def test_gate_streak_forgetting_and_ranking(self):
        s = {
            "success": 0.9,
            "timeout": 0.05,
            "collision": 0.05,
            "n": 40,
            "median": 20,
            "weakest": 0.9,
            "crossed": 0.9,
        }
        s["sides"] = {k: {**s, "n": 20} for k in "lr"}
        self.assertTrue(passes(s, "wall"))
        self.assertFalse(passes(dict(s, n=40), "gate_one", blind=True))
        self.assertIsNone(score(dict(s, success=0.0, collision=0.0)))
        fail = {**s, "success": 0, "timeout": 1, "collision": 0, "crossed": 0}
        state = State(index_of("09"), retention={"00": 1.0})
        report = {
            "cases": {
                "wall": {"primary": "D", "groups": {"A": s, "B": s, "C": s, "D": fail}}
            },
            "passed": False,
            "rows": [
                {"mode": m, "modified": 0, "helpers": int(m in "AB")} for m in "ABCD"
            ],
        }
        self.assertEqual(
            state.observe(report, {"00": 0.82}, True), ["best-guided", "diagnostic"]
        )
        self.assertNotIn("autonomous", state.best)
        report["passed"] = True
        report["cases"]["wall"]["groups"]["D"] = s
        state.observe(report, {"00": 0.82}, True)
        self.assertTrue(state.review)
        self.assertEqual(state.consecutive, 0)
        state.observe(report, {"00": 1.0}, True)
        with self.assertRaises(ValueError):
            state.promote(10)
        state.observe(report, {"00": 1.0}, True)
        state.promote(10)
        self.assertEqual(state.lesson.number, 10)
        self.assertEqual(state.retention["09"], 0.9)

    def test_small_run_cannot_promote_or_publish_best(self):
        with tempfile.TemporaryDirectory() as tmp, redirect_stdout(io.StringIO()):
            root = Path(tmp)
            args = parse(
                [
                    "--out",
                    tmp,
                    "--steps",
                    "4",
                    "--envs",
                    "1",
                    "--workers",
                    "0",
                    "--rollout",
                    "4",
                    "--seq-len",
                    "2",
                    "--epochs",
                    "1",
                    "--max-steps",
                    "3",
                    "--layouts",
                    "1",
                    "--audit",
                ]
            )
            train(args)
            self.assertFalse(list(root.glob("best*.pt")))
            policy, state = policy_load(root / "latest.pt")
            self.assertTrue(policy.velocity40 and not policy.acceleration)
            self.assertEqual(state["cycle"]["consecutive"], 0)
            self.assertEqual(len(state["slots"][0]["actions"]), 1)
            self.assertIn("loss", json.loads((root / "metrics.jsonl").read_text()))
            cycle = train(parse(["--resume", str(root / "latest.pt"), "--steps", "8"]))
            self.assertEqual(cycle.steps, 8)
            self.assertEqual(cycle.index, 0)


if __name__ == "__main__":
    unittest.main()
