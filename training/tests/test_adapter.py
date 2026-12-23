"""Tests across the simulator's restricted controller boundary."""

import math
import unittest

import numpy as np
from numpy.testing import assert_allclose, assert_array_equal

from backend.engine import CONTROL_TICKS, Command, Engine
from backend.model import HZ, Aircraft, Scene
from training.adapter import EGO_SIZE, Adapter

ZERO = (0.0, 0.0, 0.0)


def signal(t, r=(3.5, 12.8, -1.2), kind="transit", radius=0.4):
    return {"beacon": {"time": t, "relative": r, "kind": kind, "radius": radius}}


def imu(t, gyro=ZERO, acc=ZERO):
    return {"time": t, "acceleration": acc, "gyro": gyro}


class AdapterTests(unittest.TestCase):
    def test_real_control_packets_include_all_gyro_samples(self):
        e = Engine(
            Scene(
                drones=[Aircraft(id="A", start=(0, 0, 2), yaw=0)],
                obstacles=[],
                waypoints=[(0, 15, 2)],
                algorithm="custom",
                loop=False,
            )
        )
        adapter = Adapter()
        last = ZERO
        for i in range(21):
            if i:
                last = (0.3, 1, 0.2)
                e.control({"A": Command(velocity=last)})
                for _ in range(CONTROL_TICKS):
                    e.advance()
            packet = e.control_state()["drones"][0]
            t = e.tick / HZ
            packet["beacon"]["time"] = t
            obs = adapter.observe(packet, t, last)
            # Simulator truth is used only by these assertions.
            assert_allclose(obs.rotation, e.rot[0], atol=1e-6)
            assert_allclose(
                obs.features["ego"][22:25], last @ e.rot[0] / 5.5, atol=1e-6
            )
            assert_array_equal(obs.features["ego"][25:30], np.ones(5))
            self.assertTrue(obs.locked)
            self.assertEqual(obs.vertical_reliable, i != 0)
            self.assertGreater(obs.features["lidar_mask"].sum(), 0)
        self.assertGreater(e.rpy[0, 2], 1.0)

    def test_yaw_and_delayed_neighbors(self):
        adapter = Adapter()
        first = adapter.observe(
            {**signal(0, (4, 0, 0)), "sensors": {"imu": imu(0)}}, 0, ZERO
        )
        packet = {
            **signal(0.1, (4, 0, 0)),
            "samples": {
                "imu": [imu(i / HZ, (0, 0, 5 * math.pi)) for i in range(1, 21)]
            },
            "sensors": {
                "lidar": {"time": 0.1, "points": [[3, 0, 0]]},
                "tof": {"time": 0.1, "distance": {"front": 2}},
                "alt": {"time": 0.1, "distance": 1},
                "neighbors": {
                    "time": 0,
                    "peers": [
                        {"id": "B", "position": (2, 0, 0), "velocity": (1, 0, 0)}
                    ],
                },
            },
        }
        obs = adapter.observe(packet, 0.1, (1, 0, 0))
        self.assertEqual(first.distance, obs.distance)
        assert_allclose(first.features["beacon"][:3], (1, 0, 0))
        assert_allclose(obs.features["beacon"][:3], (0, -1, 0), atol=1e-6)
        assert_allclose(obs.features["ego"][22:25], (0, -1 / 5.5, 0), atol=1e-6)
        assert_allclose(obs.points, [[0, -3, 0], [2, 0, 0], [0, 0, -1]], atol=1e-6)
        assert_allclose(obs.peers, [[0, -2, 0, 0, -1, 0]], atol=1e-6)

    def test_freshness_windows_and_invalid_packets(self):
        a = Adapter()
        history = {
            "imu": [
                imu(0, acc=(50, 50, 50)),
                imu(0.02, (5, -5, 0), (20, 0, 0)),
                imu(0.07, (0, 0, 0), (0, 20, 0)),
            ],
            "flow": [
                {"time": 0.02, "velocity": (3, 0)},
                {"time": 0.04, "velocity": (0, -3)},
            ],
            "alt": [{"time": 0.02, "distance": 6}, {"time": 0.04, "distance": 6.06}],
            "tof": [
                {"time": 0, "distance": {"front": 3, "left": 6}},
                {"time": 0.05, "distance": {"front": None, "left": 12, "down": -1}},
            ],
            "lidar": [{"time": 0, "points": []}, {"time": 0.5, "points": [[1, 0, 0]]}],
            "neighbors": [
                {"time": 0, "peers": []},
                {"time": 0.05, "received_time": 0.3, "peers": [{}]},
            ],
        }
        p = {"samples": history, "sensors": {k: v[-1] for k, v in history.items()}}
        obs = a.observe(p, 0.1, ZERO)
        ego = obs.features["ego"]
        assert_allclose(ego[:6], [0.05, 0, 0.2, 0, 0, 0])
        assert_array_equal(ego[6:12], [1, 0, 1, 0, 0, 0])
        assert_allclose(
            ego[12:22], [0.5, 0.5, 0, 0.5, -0.5, 0, 0.5, -0.5, 6.06 / 60, 1]
        )
        assert_allclose(ego[25:34], [1, 1, 1, 1, 1, 0.5, 0.5, 0, 0])
        self.assertFalse(obs.vertical_reliable)
        self.assertEqual(a.timestamps["lidar"], (0, 0.1))
        self.assertEqual(a.timestamps["neighbors"], (0, 0.1))
        # Repeated polls cannot refresh packet ages or receive times.
        stale = a.observe(p, 0.101, ZERO).features["ego"]
        self.assertEqual(a.timestamps["imu"], (0.07, 0.1))
        assert_array_equal(stale[25:30], [0, 0, 0, 1, 1])
        self.assertEqual(stale[6], 0)
        self.assertEqual(stale[8], 1)
        assert_array_equal(
            a.observe({}, 0.2, ZERO).features["ego"][28:32], [1, 1, 1, 1]
        )
        assert_array_equal(
            a.observe({}, 0.201, ZERO).features["ego"][28:32], [0, 0, 1, 1]
        )

    def test_untimed_polling_and_permissions(self):
        a = Adapter()
        fake = {
            "position": [98, 0, 0],
            "map": "secret",
            "waypoints": [[40, 0, 0]],
            "rpy": [1, 2, 3],
        }
        packet = {
            "sensors": {
                "lidar": {"points": [[1, 2, 3]]},
                "radio": {"peers": [{"id": "A", "quality": 0.5, "message": "secret"}]},
                "gps": fake,
            },
            **signal(None),
            **fake,
        }
        obs = a.observe(packet, 0, ZERO)
        expected = {
            "dt": (1,),
            "lidar": (594, 4),
            "lidar_mask": (594,),
            "neighbors": (16, 8),
            "neighbors_mask": (16,),
            "ego": (EGO_SIZE,),
            "beacon": (8,),
        }
        self.assertEqual({k: v.shape for k, v in obs.features.items()}, expected)
        for k, v in obs.features.items():
            self.assertEqual(v.dtype, bool if k.endswith("_mask") else np.float32)
        self.assertEqual(a.degraded, {"lidar", "radio", "beacon"})
        self.assertEqual(a.radio, packet["sensors"]["radio"]["peers"])
        clean = Adapter().observe(
            {"sensors": {"lidar": {"points": [[1, 2, 3]]}}, **signal(None)}, 0, ZERO
        )
        for name in expected:
            assert_array_equal(obs.features[name], clean.features[name])
        packet["sensors"]["lidar"]["received_time"] = 0.4
        self.assertFalse(a.observe(packet, 0.4, ZERO).locked)
        self.assertEqual(a.timestamps["lidar"], (0, 0))

    def test_lidar_raw_copy_voxel_nearest_empty(self):
        a = Adapter()
        cloud = [
            [1.02, 0, 0],
            [1, 0, 0],
            [0, 0, 0],
            [0.5, 0, 0],
            [61, 0, 0],
            [math.nan, 0, 0],
        ]
        obs = a.observe({"sensors": {"lidar": {"time": 0, "points": cloud}}}, 0, ZERO)
        assert_allclose(obs.points, [[1.02, 0, 0], [1, 0, 0], [0.5, 0, 0]])
        self.assertTrue(obs.lidar_corrupt)
        self.assertEqual(obs.features["lidar_mask"].sum(), 2)
        assert_allclose(
            obs.features["lidar"][:2], [[0.5 / 60, 0, 0, 2 / 3], [1 / 60, 0, 0, 0.5]]
        )
        self.assertAlmostEqual(obs.features["ego"][32], 3 / 594)
        empty = a.observe(
            {"sensors": {"lidar": {"time": 0.1, "points": []}}}, 0.1, ZERO
        )
        self.assertEqual(len(empty.points), 0)
        self.assertEqual(empty.features["ego"][28], 1)
        self.assertFalse(empty.features["lidar_mask"].any())
        self.assertFalse(empty.lidar_corrupt)

    def test_cpa_priority_and_all_peers_for_safety(self):
        peers = [
            {"id": str(i), "position": (i, 0, 0), "velocity": ZERO}
            for i in range(1, 21)
        ]
        crossing = {"id": "fast", "position": (8, 0, 0), "velocity": (-6, 0, 0)}
        peers.extend(
            [crossing, crossing, None, {"position": (math.nan, 0, 0), "velocity": ZERO}]
        )
        obs = Adapter().observe(
            {"sensors": {"neighbors": {"time": 0, "peers": peers}}}, 0, ZERO
        )
        self.assertEqual(obs.peers.shape, (21, 6))
        self.assertTrue(obs.features["neighbors_mask"].all())
        assert_allclose(
            obs.features["neighbors"][0], [8 / 60, 0, 0, -1, 0, 0, 2 / 3, 0], atol=1e-6
        )
        self.assertEqual(obs.features["ego"][33], 1)

    def test_lock_loss_two_fresh_packets_and_handover(self):
        a = Adapter()
        obs = a.observe(signal(0), 0, ZERO)
        r = np.array([3.5, 12.8, -1.2])
        d = np.linalg.norm(r)
        assert_allclose(obs.features["beacon"], [*r / d, d / 60, 0.2, 1, 1, 0])
        self.assertTrue(a.observe({}, 0.30, ZERO).locked)
        self.assertFalse(a.observe({}, 0.31, ZERO).locked)
        frame = signal(0.4)
        self.assertFalse(a.observe(frame, 0.4, ZERO).locked)
        self.assertFalse(a.observe(frame, 0.41, ZERO).locked)
        tracked = a.observe(signal(0.5, (3.5, 12.8, -1.25)), 0.5, ZERO)
        self.assertTrue(tracked.locked and tracked.vertical_reliable)
        assert_allclose(tracked.velocity, [0, 0, 0.5])
        lost = a.observe({"beacon": None}, 0.6, ZERO)
        assert_allclose(lost.features["beacon"], [0, 0, 0, 0, 0, 0, 0, 1 / 3])
        self.assertFalse(a.observe({}, 3.6, ZERO).interrupted)
        self.assertTrue(a.observe({}, 3.7, ZERO).interrupted)
        new = a.observe(signal(6, (100, 0, 0), "unknown", 5), 6, ZERO, switched=True)
        self.assertTrue(new.locked)
        self.assertEqual(new.distance, 100)
        self.assertEqual(new.radius, 5)
        self.assertFalse(new.vertical_reliable or new.interrupted)
        assert_array_equal(new.features["beacon"], [1, 0, 0, 1, 1, 0, 1, 0])

    def test_invalid_beacon_and_sparse_updates(self):
        for p in [
            signal(0, (0, 0, math.inf)),
            signal(0, radius=0),
            signal(0, np.array(1.0)),
            signal(0.1),
        ]:
            self.assertFalse(Adapter().observe(p, 0, ZERO).locked)
        a = Adapter()
        self.assertTrue(a.observe(signal(0, ZERO), 0, ZERO).locked)
        self.assertFalse(a.observe(signal(0.4), 0.4, ZERO).locked)
        self.assertTrue(a.observe(signal(0.5), 0.5, ZERO).locked)
