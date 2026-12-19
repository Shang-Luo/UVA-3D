import unittest
from types import SimpleNamespace
from unittest.mock import patch

import numpy as np

from backend.engine import CONTROL_TICKS
from backend.model import Aircraft, Scene, Waypoint
from training.env import STAGES, Env, step_reward


def scene(*waypoints):
    return Scene(
        drones=[Aircraft(id="one", start=(0, 0, 2))],
        waypoints=list(waypoints),
        obstacles=[],
    )


class TestEnv(unittest.TestCase):
    def test_curriculum_policy_rows_and_clock(self):
        for stage, n in zip(STAGES, (1, 1, 1, 1, 1, 2, 4, 8), strict=True):
            with self.subTest(stage=stage):
                env = Env(stage, max_steps=1)
                initial = env.reset(15)
                self.assertEqual(initial["lidar"].shape, (n, 594, 4))
                self.assertEqual(initial["ego"].shape, (n, 34))
                self.assertEqual(len(env.ids), n)
                total = 2 if stage == "scripted" else n
                goals = {m.waypoints[0].position for m in env.engine.missions}
                self.assertEqual(len(goals), total)
                self.assertEqual(initial["neighbors_mask"].sum(), n * (total - 1))
                action = np.ones((n, 3))
                final, reward, terminated, truncated, info = env.step(action)
                self.assertFalse(terminated)
                self.assertTrue(truncated and info["timeout"])
                self.assertEqual(reward.shape, (n,))
                self.assertEqual(env.engine.tick, CONTROL_TICKS)
                self.assertEqual(len(env.engine.history[0]["imu"]), 20)
                self.assertEqual(info["time"], 0.1)
                self.assertTrue(info["valid"].all())
                self.assertFalse(np.array_equal(initial["ego"], final["ego"]))
                if stage == "scripted":
                    self.assertGreater(np.linalg.norm(env.engine.vel[1]), 0.0)
                with self.assertRaises(RuntimeError):
                    env.step(action)

    def test_replay_seed_and_independent_caches(self):
        env = Env("swarm2", delay=1, drop=0.3, blackout=0.2)

        def trajectory(seed):
            obs = env.reset(seed)
            self.assertIsNot(env.adapters[0], env.adapters[1])
            rows = [obs["beacon"]]
            for _ in range(6):
                obs, *_ = env.step(np.ones((2, 3)))
                rows.append(obs["beacon"])
            return np.stack(rows)

        path = trajectory(123)
        np.testing.assert_array_equal(path, trajectory(123))
        self.assertFalse(np.array_equal(path, trajectory(124)))

    def test_world_translation_and_future_goal_are_hidden(self):
        first = Env(scene=scene((4, 1, 3), (7, 8, 9)))
        shifted = scene((84, -19, 3), (10, 20, 30))
        shifted.drones[0].start = (80, -20, 2)
        second = Env(scene=shifted)
        a, b = first.reset(1), second.reset(1)
        self.assertEqual(
            set(a),
            {"lidar", "lidar_mask", "neighbors", "neighbors_mask", "ego", "beacon"},
        )
        for _ in range(3):
            for key in a:
                np.testing.assert_allclose(a[key], b[key], atol=1e-6)
            a, *_ = first.step([[1, 0, 0]])
            b, *_ = second.step([[1, 0, 0]])

    def test_onboard_timing_and_network_outages(self):
        env = Env("swarm2", delay=2)
        obs = env.reset(1)
        np.testing.assert_array_equal(obs["ego"][0, 25:30], [1, 1, 1, 0, 0])
        for _ in range(2):
            env.step(np.zeros((2, 3)))
        stamps = env.adapters[0].timestamps
        self.assertEqual(stamps["imu"], (0.2, 0.2))
        for source in ("beacon", "lidar", "neighbors", "radio"):
            self.assertEqual(stamps[source], (0.0, 0.2))
        for fault in ({"blackout": 1}, {"drop": 1}):
            env = Env(**fault)
            obs = env.reset(2)
            self.assertEqual(obs["beacon"][0, 6], 0)
            self.assertEqual(obs["ego"][0, 28], int("blackout" in fault))
            for _ in range(31):
                _, _, term, trunc, info = env.step([[1, 0, 0]])
                self.assertFalse(term)
                np.testing.assert_array_equal(info["executed"], np.zeros((1, 3)))
            self.assertTrue(trunc and info["interrupted"])
            self.assertFalse(info["timeout"])

    def test_delayed_beacons_do_not_cross_handover(self):
        env = Env(scene=scene((1, 0, 2), (2, 0, 2)), delay=1, max_steps=60)
        env.reset(1)
        passed = 0
        for _ in range(60):
            obs, reward, term, trunc, info = env.step([[1, 0, 0]])
            if info["switched"][0]:
                self.assertEqual(obs["beacon"][0, 6], 0)
                self.assertAlmostEqual(float(reward[0]), 9.99, places=2)
                passed += 1
            if term or trunc:
                break
        self.assertTrue(term and info["success"])
        self.assertFalse(trunc)
        self.assertEqual(passed, 2)

    def test_one_drone_can_finish_before_the_rest(self):
        env = Env("swarm2")
        env.reset(12)
        env.engine.missions[0].waypoints[0] = tuple(env.engine.pos[0])
        for first in (True, False):
            _, _, term, trunc, info = env.step(np.zeros((2, 3)))
            self.assertFalse(term or trunc or info["success"])
            np.testing.assert_array_equal(info["finished"], [True, False])
            np.testing.assert_array_equal(info["valid"], [first, True])
            np.testing.assert_array_equal(info["passed"], [int(first), 0])

    def test_automatic_landing_and_relaunch_are_not_outages(self):
        route = scene(Waypoint(kind="land", position=(1, 0, 0), radius=0.6), (2, 0, 2))
        env = Env(scene=route, max_steps=160)
        env.reset(6)
        # The original application scene is left intact.
        self.assertEqual(route.algorithm, "beacon")
        self.assertTrue(route.loop)
        phases, bonuses = set(), []
        for _ in range(160):
            manual = env.valid[0]
            _, reward, term, trunc, info = env.step([[1, 0, 0]])
            phases.add(env.engine.missions[0].phase)
            self.assertEqual(info["valid"][0], manual)
            if info["switched"][0]:
                bonuses.append(reward[0])
            if term or trunc:
                break
        self.assertFalse(trunc)
        self.assertTrue(term and info["success"])
        self.assertTrue({"landed", "takeoff", "complete"} <= phases)
        np.testing.assert_allclose(bonuses, [10, 10], atol=0.02)

    def test_d_preserves_early_stages_and_default_control(self):
        for stage in STAGES:
            self.assertFalse(Env(stage).unshielded)
            self.assertEqual(
                Env(stage, experiment_d=True).unshielded,
                stage in ("forest", "scripted", "swarm2", "swarm4", "swarm8"),
            )
        from training.safety import enforce

        with patch("training.env.enforce", wraps=enforce) as control:
            for env in (Env("gate", experiment_d=True), Env("forest")):
                env.reset(5)
                env.step([[1, 0, 0]])
            self.assertEqual(control.call_count, 2)

    def test_d_real_obstacle_and_peer_collision(self):
        for stage, kind in (("forest", "obstacle"), ("swarm2", "peer")):
            env = Env(stage, experiment_d=True, max_steps=100)
            obs = env.reset(5)
            for _ in range(100):
                obs, reward, term, trunc, info = env.step(obs["beacon"][:, :3])
                np.testing.assert_array_equal(info["command"], info["executed"])
                self.assertFalse(any(info["reason"]))
                if term or trunc:
                    break
            self.assertTrue(term and info["collided"].all())
            self.assertFalse(trunc or info["success"])
            self.assertEqual(info["collision"], kind)
            np.testing.assert_array_equal(reward, np.full(env.n, -100.0))
            with self.assertRaises(RuntimeError):
                env.step(np.zeros((env.n, 3)))

    def test_real_swept_contacts_end_the_episode(self):
        # Isolate event handling by bypassing only the safety controller.
        def straight(action, obs, previous):
            v = 2 * (obs.rotation @ obs.features["beacon"][:3])
            return v, v, "", np.inf

        with patch("training.env.enforce", straight):
            for stage, kind in (("pillar", "obstacle"), ("swarm2", "peer")):
                env = Env(stage, max_steps=80)
                env.reset(5)
                for _ in range(80):
                    _, reward, term, trunc, info = env.step(np.zeros((env.n, 3)))
                    if term or trunc:
                        break
                self.assertTrue(term and info["collided"].all())
                self.assertFalse(trunc or info["success"])
                self.assertEqual(info["collision"], kind)
                self.assertTrue((reward < -29).all())

    def test_reward_terms_and_event_precedence(self):
        before = SimpleNamespace(distance=5, locked=True)
        after = SimpleNamespace(distance=4, locked=True)
        vectors = np.array([[0, 0, 0], [2, 0, 0], [1, 0, 0]], dtype=np.float32)
        reward = step_reward(before, after, *vectors, 0.3, 0, False, True)
        self.assertAlmostEqual(
            float(reward), 2 - 0.01 - 0.05 - 0.005 - 0.0125, places=6
        )
        after.locked = False
        zeros = np.zeros_like(vectors)
        self.assertAlmostEqual(
            step_reward(before, after, *zeros, np.inf, 0, False, True), -0.01
        )
        after.locked = True
        self.assertAlmostEqual(
            step_reward(before, after, *zeros, np.inf, 1, True, True), -30.01, places=5
        )
