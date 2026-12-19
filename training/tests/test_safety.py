import math
import unittest

import numpy as np

from backend.engine import Engine
from backend.geometry import REACH, rotation
from backend.model import HZ, Aircraft, Scene
from training.adapter import Observation
from training.safety import MARGIN, _brake_time_factor, enforce

ZERO = (0, 0, 0)
FORWARD = (1, 0, 0)


def observation(points=(), peers=(), velocity=ZERO, **changes):
    features = {"ego": np.zeros(34, np.float32), "beacon": np.zeros(8, np.float32)}
    features["ego"][25:30] = 1
    features["beacon"][0] = 1
    obs = Observation(
        features=features,
        rotation=np.eye(3, dtype=np.float32),
        points=np.array(points, np.float32).reshape(-1, 3),
        peers=np.array(peers, np.float32).reshape(-1, 6),
        velocity=np.array(velocity, np.float32),
        vertical_reliable=True,
        distance=10.0,
        radius=0.4,
        kind="transit",
        locked=True,
        interrupted=False,
    )
    for name, value in changes.items():
        setattr(obs, name, value)
    return obs


class SafetyTests(unittest.TestCase):
    def test_actual_engine_braking_stays_inside_model(self):
        scene = Scene(
            algorithm="custom",
            drones=[Aircraft(id="A", start=(0, 0, 10), yaw=0)],
            waypoints=[],
            obstacles=[],
        )
        for v in ((0.2, 0, 0), (2, 0, 0), (0, 0, 1), (0, 2, -1)):
            with self.subTest(v=v):
                engine = Engine(scene)
                engine.vel[0] = v
                for _ in range(2 * HZ):
                    if engine.need_control:
                        engine.control({})  # request zero target velocity
                    self.assertTrue(engine.advance())
                distance = np.linalg.norm(engine.pos - engine.starts)
                speed = float(np.linalg.norm(v))
                self.assertGreater(distance, 0)
                self.assertLess(
                    distance, speed * _brake_time_factor(speed, np.array(v) / speed)
                )

    def test_body_to_enu_and_slew(self):
        obs = observation(
            rotation=rotation(np.array([[0, 0, math.pi / 2]]))[0].astype(np.float32)
        )
        command, safe, reason, clearance = enforce((1, 0, 1), obs, ZERO)
        np.testing.assert_allclose(command, (0, 0.2, 0.1), atol=1e-6)
        np.testing.assert_array_equal(safe, command)
        self.assertEqual(safe.dtype, np.float32)
        self.assertFalse(reason)
        self.assertTrue(math.isinf(clearance))

    def test_speed_caps_and_approach(self):
        obs = observation()
        previous = ZERO
        for _ in range(15):
            _, previous, reason, _ = enforce((1, 1, -1), obs, previous)
            self.assertFalse(reason)
        self.assertAlmostEqual(np.linalg.norm(previous[:2]), 2, places=5)
        self.assertAlmostEqual(previous[2], -1)
        obs.distance = 0.325  # remaining 0.125 m to half radius
        command, *_ = enforce((1, 1, -1), obs, previous)
        self.assertAlmostEqual(np.linalg.norm(command), 0.5)

    def test_beacon_loss_and_unknown_kind(self):
        command, *_ = enforce(FORWARD, observation(locked=False), (1, 0, -0.4))
        np.testing.assert_allclose(command, (0.8, 0, -0.3))
        obs = observation(kind="unknown")
        command, *_ = enforce((0, 0, -1), obs, ZERO)
        np.testing.assert_allclose(command, (0.2, 0, 0))
        obs.distance = 0.35
        command, *_ = enforce((0, 0, -1), obs, ZERO)
        np.testing.assert_array_equal(command, ZERO)

    def test_scaled_capsule_and_older_scan(self):
        obs = observation(points=[(REACH + MARGIN + 1, 0, 0)])
        command, safe, reason, clearance = enforce(FORWARD, obs, (2, 0, 0))
        np.testing.assert_array_equal(command, (2, 0, 0))
        np.testing.assert_array_equal(safe, (1.5, 0, 0))
        self.assertEqual(reason, "scaled_0.75")
        self.assertAlmostEqual(clearance, 1 + MARGIN, places=5)
        obs.features["ego"][30] = 1
        _, safe, reason, _ = enforce(FORWARD, obs, (2, 0, 0))
        np.testing.assert_array_equal(safe, FORWARD)
        self.assertEqual(reason, "scaled_0.5")

    def test_zero_command_does_not_erase_momentum(self):
        obs = observation(points=[(1.6, 0.35, 0)], velocity=(2, 0, 0), locked=False)
        _, safe, reason, _ = enforce(ZERO, obs, ZERO)
        np.testing.assert_array_equal(safe, ZERO)
        self.assertEqual(reason, "emergency_brake")

    def test_escape_and_floor(self):
        obs = observation(points=[(-0.6, 0, 0), (0, 0, -0.45)])
        _, safe, reason, _ = enforce((1, 0, 1), obs, ZERO)
        self.assertFalse(reason)
        np.testing.assert_allclose(safe, (0.2, 0, 0.1))
        _, safe, reason, _ = enforce((0, 0, -1), obs, ZERO)
        np.testing.assert_array_equal(safe, ZERO)
        self.assertTrue(reason)

    def test_unknown_vertical_speed_and_invalid_coverage(self):
        obs = observation(points=[(0, 0, 1.2)], vertical_reliable=False)
        _, _, reason, _ = enforce(ZERO, obs, ZERO)
        self.assertEqual(reason, "emergency_brake")
        obs = observation(lidar_corrupt=True)
        self.assertEqual(enforce(FORWARD, obs, ZERO)[2], "coverage")
        for source in (25, 26, 28):
            obs = observation()
            obs.features["ego"][source] = 0
            _, safe, reason, _ = enforce(FORWARD, obs, ZERO)
            np.testing.assert_array_equal(safe, ZERO)
            self.assertEqual(reason, "coverage")

    def test_sparse_polar_beam_gap(self):
        # At elevation 51°, azimuth 22.5° no LiDAR ray is within 20°.
        obs = observation()
        _, safe, reason, _ = enforce((0.029, 0.012, 0.078), obs, ZERO)
        np.testing.assert_array_equal(safe, ZERO)
        self.assertEqual(reason, "coverage")
        # An effectively stationary vehicle has no critical travel direction.
        obs.velocity = np.array((0, 1e-11, 0), dtype=np.float32)
        self.assertFalse(enforce(FORWARD, obs, ZERO)[2])

    def test_hover_checks_every_peer(self):
        # Include one incoming peer beyond the network's sixteen-row input.
        peers = [(3, 0, 0, 1, 0, 0)] * 16
        self.assertFalse(enforce(ZERO, observation(peers=peers), ZERO)[2])
        peers.append((2, 0, 0, -1, 0, 0))
        _, safe, reason, clearance = enforce(ZERO, observation(peers=peers), ZERO)
        np.testing.assert_array_equal(safe, ZERO)
        self.assertEqual(reason, "emergency_brake")
        self.assertAlmostEqual(clearance, 2 - 2 * REACH, places=5)

    def test_evasion_before_hover_brake(self):
        obs = observation(peers=[(3, 1.31, 0, -2, 0, 0)])
        self.assertEqual(enforce(ZERO, obs, ZERO)[2], "emergency_brake")
        _, safe, reason, _ = enforce((0, -1, 0), obs, ZERO)
        self.assertFalse(reason)
        np.testing.assert_allclose(safe, (0, -0.2, 0))

    def test_peer_velocity_uses_ego_compensation(self):
        # Relative -1 means a stationary peer if the drone moves at +1.
        obs = observation(peers=[(2.5, 0, 0, -1, 0, 0)], velocity=FORWARD)
        self.assertFalse(enforce(ZERO, obs, ZERO)[2])
        # Relative +0.2 means the peer is still moving toward the origin
        # if this drone was moving backward at 1 m/s, then stopped.
        obs = observation(peers=[(2.5, 0, 0, 0.2, 0, 0)], velocity=(-1, 0, 0))
        self.assertEqual(enforce(ZERO, obs, ZERO)[2], "emergency_brake")
