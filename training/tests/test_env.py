import unittest
from types import SimpleNamespace
from unittest.mock import patch

import numpy as np

from backend.engine import CONTROL_TICKS, MAX_ACCEL, Engine
from backend.model import Aircraft, Scene, Waypoint
from training.adapter import EGO_SIZE
from training.env import STAGES, Env, step_reward
from training.problems import builtin


def scene(*waypoints):
    return Scene(
        drones=[Aircraft(id="one", start=(0, 0, 2))],
        waypoints=list(waypoints),
        obstacles=[],
    )


class TestEnv(unittest.TestCase):
    def test_curriculum_policy_rows_and_clock(self):
        self.assertEqual(
            STAGES,
            (
                "straight",
                "wall",
                "over_under",
                "gate_one",
                "gate_pair",
                "gate_offset",
                "bamboo",
                "container_portal",
                "gate_forest",
                "mission",
            ),
        )
        n = 1
        for stage in STAGES:
            with self.subTest(stage=stage):
                env = Env(stage, max_steps=1)
                initial = env.reset(15)
                self.assertTrue(env.unshielded)
                self.assertEqual(env.engine.cfg, builtin(stage, 15).scene())
                self.assertTrue(env.engine.cfg.ceiling.enabled)
                self.assertEqual(initial["lidar"].shape, (n, 594, 4))
                self.assertEqual(initial["ego"].shape, (n, EGO_SIZE))
                self.assertEqual(len(env.ids), n)
                self.assertEqual(initial["neighbors_mask"].sum(), 0)
                if stage == "mission":
                    self.assertEqual(
                        [w.kind for w in env.engine.cfg.waypoints],
                        ["land", "transit", "land"],
                    )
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
                with self.assertRaises(RuntimeError):
                    env.step(action)

    def test_replay_seed_and_independent_caches(self):
        env = Env("gate_one", delay=1, drop=0.3, blackout=0.2)

        def trajectory(seed):
            obs = env.reset(seed)
            rows = [obs["beacon"]]
            for _ in range(6):
                obs, *_ = env.step(np.ones((1, 3)))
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
            {"lidar", "lidar_mask", "neighbors", "neighbors_mask", "ego", "beacon", "dt"},
        )
        for _ in range(3):
            for key in a:
                np.testing.assert_allclose(a[key], b[key], atol=1e-6)
            a, *_ = first.step([[1, 0, 0]])
            b, *_ = second.step([[1, 0, 0]])

    def test_onboard_timing_and_network_outages(self):
        env = Env("gate_one", delay=2)
        obs = env.reset(1)
        np.testing.assert_array_equal(obs["ego"][0, 25:30], [1, 1, 1, 0, 0])
        for _ in range(2):
            env.step(np.zeros((1, 3)))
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
                self.assertAlmostEqual(np.linalg.norm(info["executed"]), 1, places=5)
                self.assertFalse(any(info["reason"]))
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
            # On handback the UAV is still climbing. The test pilot must
            # counter that velocity with acceleration after automatic takeoff.
            dz = -0.24 if "takeoff" in phases else 0
            _, reward, term, trunc, info = env.step([[1, 0, dz]])
            if not manual:
                np.testing.assert_array_equal(info["executed"], [[0, 0, 0]])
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

    def test_all_maps_direct_acceleration_without_safety_or_velocity_tracking(self):
        with (
            patch("training.safety.enforce", side_effect=AssertionError),
            patch("training.safety.nominal_only", side_effect=AssertionError),
            patch("backend.engine.limit_ascent", side_effect=AssertionError),
            patch.object(Engine, "guidance", side_effect=AssertionError),
        ):
            for stage in STAGES:
                with self.subTest(stage=stage):
                    env = Env(stage)
                    env.reset(5)
                    p = env.engine.pos.copy()
                    a = np.array([[1.0, -0.5, 2.0]])
                    _, _, _, _, info = env.step(a)
                    np.testing.assert_allclose(info["executed"], a)
                    np.testing.assert_allclose(info["velocity"], 0.1 * a, atol=1e-7)
                    np.testing.assert_allclose(env.engine.pos - p, 0.005 * a, atol=1e-7)
                    self.assertFalse(any(info["reason"]))
                    env.step([[0.0, 0.0, 0.0]])
                    np.testing.assert_allclose(env.engine.vel, 0.1 * a, atol=1e-7)
                    np.testing.assert_allclose(env.engine.pos - p, 0.015 * a, atol=1e-7)

    def test_execution_audit_detects_a_single_modified_tick(self):
        env = Env()
        env.reset(1)
        advance = env.engine.advance

        def altered(*, acceleration):
            if env.engine.tick == 5:
                acceleration = 0.5 * acceleration
            return advance(acceleration=acceleration)

        with patch.object(env.engine, "advance", altered):
            _, _, _, _, info = env.step([[1, 0, 0]])
        self.assertEqual(info["applied_ticks"], CONTROL_TICKS)
        self.assertEqual(info["reason"], ["acceleration_changed"])

    def test_immediate_reversal_no_speed_or_slew_limit(self):
        env = Env("straight")
        env.reset(1)
        for x in [5.5] * 5 + [-5.5]:
            speed = env.engine.vel[0, 0]
            action = np.array([[x, 0, 0]]) @ env.states[0].rotation
            _, _, _, _, info = env.step(action)
            self.assertAlmostEqual(info["velocity"][0, 0], speed + 0.1 * x, places=5)
        self.assertGreater(env.engine.vel[0, 0], 2.0)
        for invalid in ([[5, 5, 0]], [[0, np.nan, 0]], [1, 2, 3]):
            with self.assertRaises(ValueError):
                env.step(invalid)

    def test_contacts_really_end_the_episode(self):
        for stage, kind, a in (
            ("wall", "obstacle", [[4, 0, 0]]),
            ("straight", "ceiling", [[0, 0, 5]]),
            ("straight", "obstacle", [[0, 0, -5]]),
        ):
            with self.subTest(stage=stage, kind=kind):
                env = Env(stage, max_steps=100)
                env.reset(5)
                time = 0
                for _ in range(100):
                    _, reward, term, trunc, info = env.step(a @ env.states[0].rotation)
                    if info["applied_ticks"]:
                        np.testing.assert_allclose(info["executed"], a, atol=1e-5)
                    self.assertGreater(info["time"], time)
                    time = info["time"]
                    if term or trunc:
                        break
                self.assertTrue(term and info["collided"].all())
                self.assertFalse(trunc or info["success"])
                self.assertEqual(info["collision"], kind)
                np.testing.assert_array_equal(reward, [-100.0])
                with self.assertRaises(RuntimeError):
                    env.step(np.zeros((1, 3)))

    def test_reward_terms_and_event_precedence(self):
        before = SimpleNamespace(distance=5, locked=True, kind="transit")
        after = SimpleNamespace(distance=4, locked=True, kind="transit")
        vectors = np.array([[0, 0, 0], [2, 0, 0]], dtype=np.float32)
        reward = step_reward(before, after, *vectors, 0.3, 0, False, True)
        self.assertAlmostEqual(
            float(reward), 2 - 0.01 - 0.05 - 0.02 * (2 / MAX_ACCEL) ** 2, places=6
        )
        after.locked = False
        zeros = np.zeros_like(vectors)
        self.assertAlmostEqual(
            step_reward(before, after, *zeros, np.inf, 0, False, True), -0.01
        )
        after.locked = True
        self.assertAlmostEqual(
            step_reward(before, after, *zeros, np.inf, 1, True, True), -100, places=5
        )
