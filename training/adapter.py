"""Time-align restricted controller packets for a single vehicle.

The simulator reports LiDAR and beacon offsets in ENU, but neighbors, flow,
ToF and IMU in forward/left/up. Episodes initialize level, facing east. Gyros
then track attitude without reading simulator pose, GPS or map data.
"""

import math
from collections import deque
from dataclasses import dataclass

import numpy as np

from backend.engine import MAX_ACCEL
from backend.geometry import PARTS, REACH, rotation
from backend.model import AXES

ACCELERATION_SPACE = "acceleration_flu_mps2_v1"
VELOCITY_SPACE = "velocity_flu_mps_v1"
VELOCITY_EGO = 34
EXTENDED_EGO = 40  # Measured velocity and world up, independent of action units.
ACCELERATION_EGO = EXTENDED_EGO  # Existing callers may import this name.
EPS = 1e-8
RANGE = 60.0
RAYS = 594
OBS_KEYS = ("lidar", "lidar_mask", "neighbors", "neighbors_mask", "ego", "beacon")
MAX_PEERS = 16
BEACON_TTL = 0.30
DIRECTIONS = tuple(AXES)
UNIT = np.asarray([AXES[d] for d in DIRECTIONS], np.float32)


class ActionSpaceError(ValueError):
    """A public diagnostic for an unsupported or inconsistent checkpoint."""


def uses_acceleration(checkpoint):
    """Never guess physical units from a filename, stage or experiment label."""
    space = checkpoint.get("action_space")
    if space not in (None, ACCELERATION_SPACE, VELOCITY_SPACE):
        raise ActionSpaceError("未知的动作类型，请使用本项目的速度或加速度检查点")
    if checkpoint.get("args", {}).get("action_space", space) != space:
        raise ActionSpaceError("检查点与训练参数中的动作类型不一致")
    acceleration = space == ACCELERATION_SPACE
    expected = EXTENDED_EGO if space is not None else VELOCITY_EGO
    if checkpoint["model"]["ego.0.weight"].shape[1] != expected:
        raise ActionSpaceError("动作类型与输入维度不一致，请使用完整的训练检查点")
    return acceleration


@dataclass(slots=True)
class Observation:
    features: dict[str, np.ndarray]
    rotation: np.ndarray
    points: np.ndarray
    peers: np.ndarray
    velocity: np.ndarray
    vertical_reliable: bool
    distance: float
    radius: float
    kind: str
    locked: bool
    interrupted: bool
    lidar_corrupt: bool = False


def _finite(x):
    return isinstance(x, (int, float, np.number)) and math.isfinite(x)


def _vector(x, n=3):
    return (
        isinstance(x, (list, tuple, np.ndarray))
        and (not isinstance(x, np.ndarray) or x.ndim == 1)
        and len(x) == n
        and all(map(_finite, x))
    )


def _cloud(data, rot):
    """Keep all usable returns for braking; pool only the nearest per voxel."""
    features = np.zeros((RAYS, 4), np.float32)
    mask = np.zeros(RAYS, bool)
    empty = np.empty((0, 3), np.float32)
    if data is None:
        return features, mask, empty, False
    try:
        raw = np.asarray(data, dtype=np.float32)
    except (TypeError, ValueError):
        return features, mask, empty, True
    if not raw.size:
        return features, mask, empty, False
    if raw.ndim != 2 or raw.shape[1] != 3:
        return features, mask, empty, True
    good = np.isfinite(raw).all(axis=1)
    corrupt = not good.all() or len(raw) > RAYS
    pts = raw[good] @ rot
    d = np.linalg.norm(pts, axis=1)
    keep = d <= RANGE
    # The sensor normally excludes self returns. Do not erase a real near
    # obstacle simply because it lies inside the bounding sphere.
    near = d <= REACH
    if near.any():
        delta = pts[near, None, :] - PARTS[:, :3]
        inside = (np.sum(delta[:, :, :2] ** 2, axis=2) <= PARTS[:, 3] ** 2) & (
            np.abs(delta[:, :, 2]) <= PARTS[:, 4]
        )
        keep[near] &= ~inside.any(axis=1)
    pts, d = pts[keep], d[keep]
    if len(pts):
        # Packed indices, each axis in [-400,400]. Break ties deterministically.
        x, y, z = np.floor(pts.T / 0.15).astype(np.int64)
        keys = (x * 1024 + y) * 1024 + z
        order = np.lexsort((*pts.T, d, keys))
        unique = order[np.r_[True, np.diff(keys[order]) != 0]]
        if len(unique) > RAYS:
            unique = unique[np.argsort(d[unique])[:RAYS]]
        n = len(unique)
        features[:n, :3] = pts[unique] / RANGE
        features[:n, 3] = 1 / (1 + d[unique])
        mask[:n] = True
    return features, mask, pts, corrupt


def _neighbors(packets, align):
    features = np.zeros((MAX_PEERS, 8), np.float32)
    mask = np.zeros(MAX_PEERS, bool)
    rows, seen = [], set()
    for peer in packets:
        if not isinstance(peer, dict):
            continue
        p, v = peer.get("position"), peer.get("velocity")
        key = peer.get("id")
        if key is not None and not isinstance(key, (int, str)):
            continue
        if key in seen or not _vector(p) or not _vector(v):
            continue
        if key is not None:
            seen.add(key)
        rows.append((*p, *v))
    raw = np.asarray(rows, np.float32).reshape(-1, 6)
    if rows:
        if align is not None:
            raw = (raw.reshape(-1, 3) @ align).reshape(-1, 6)
        p, v = raw[:, :3], raw[:, 3:]
        tau = np.clip(-(p * v).sum(1) / ((v * v).sum(1) + 1e-6), 0, 2)
        miss = np.linalg.norm(p + tau[:, None] * v, axis=1)
        ix = np.lexsort((*raw.T, miss))[:MAX_PEERS]
        n = len(ix)
        features[:n, :3] = p[ix] / RANGE
        features[:n, 3:6] = v[ix] / 6
        features[:n, 6] = tau[ix] / 2
        features[:n, 7] = miss[ix] / RANGE
        mask[:n] = True
    return features, mask, raw


class Adapter:
    """Use a fresh instance at episode reset; retain it on waypoint switch."""

    def __init__(self, initial_yaw=0.0, *, acceleration=False, velocity40=False):
        self.acceleration = acceleration
        self.extended = acceleration or velocity40
        self.timestamps = {}  # source -> (sample time, receive time)
        self.degraded = set()
        self._untimed = {}
        self._window = {k: deque() for k in ("imu", "flow", "alt")}
        self._tof = {}
        self._latest = {}
        self.radio = []
        self._rpy = np.array([0.0, 0.0, initial_yaw])  # Configured launch heading
        self._gyro_time = None
        self._frames = deque()
        self._beacon = None
        self._beacon_start = -math.inf
        self._lost_since = None
        self._streak = 0
        self._measured = None

    def _accept(self, source, packet, now):
        if not isinstance(packet, dict):
            return None
        received = packet.get("received_time", now)
        if not _finite(received) or received > now + EPS:
            return None
        t = packet.get("time")
        if t is None:
            # Conservative fallback: an identical unclocked reading may be a
            # repeated poll. Never advance its first reception timestamp.
            fingerprint = repr(
                {k: v for k, v in packet.items() if k != "received_time"}
            )
            if self._untimed.get(source) == fingerprint:
                return None
            self._untimed[source] = fingerprint
            self.degraded.add(source)
            t = received
        if (
            not _finite(t)
            or t > received + EPS
            or t <= self.timestamps.get(source, (-math.inf,))[0]
        ):
            return None
        self.timestamps[source] = (t, received)
        return t

    def _gyro(self, t, rate):
        """Invert body rates to ZYX Euler rates at the previous sample."""
        prev, self._gyro_time = self._gyro_time, t
        if prev is None:
            return
        a, b, _ = self._rpy
        u, v, w = rate
        c, s = math.cos(a), math.sin(a)
        yaw_rate = (v * s + w * c) / max(1e-6, math.cos(b))
        dt = t - prev
        self._rpy[0] += (u + yaw_rate * math.sin(b)) * dt
        self._rpy[1] += (v * c - w * s) * dt
        self._rpy[2] += yaw_rate * dt

    def _ingest(self, drone, now):
        sensors, history = drone.get("sensors", {}), drone.get("samples", {})
        for key in ("imu", "flow", "alt", "tof", "lidar", "neighbors", "radio"):
            # samples is chronological in the API. sensors repeats the last
            # sample for lightweight instruments, removed by _accept.
            for sample in (*history.get(key, ()), sensors.get(key)):
                t = self._accept(key, sample, now)
                if t is None:
                    continue
                if key == "imu":
                    acc, gyro = sample.get("acceleration"), sample.get("gyro")
                    if _vector(acc) and _vector(gyro):
                        self._gyro(t, gyro)
                        self._window[key].append((t, (*acc, *gyro)))
                elif key == "flow":
                    v = sample.get("velocity")
                    if _vector(v, 2):
                        self._window[key].append((t, v))
                elif key == "alt":
                    d = sample.get("distance")
                    if _finite(d) and 0 <= d <= RANGE:
                        self._window[key].append((t, d))
                elif key == "tof":
                    for direction, d in sample.get("distance", {}).items():
                        if direction in AXES and _finite(d) and 0 <= d <= RANGE:
                            self._tof[direction] = (t, d)
                elif key == "radio":
                    self.radio = sample.get("peers", [])
                else:
                    self._latest[key] = sample.get(
                        "points" if key == "lidar" else "peers"
                    )
        for q in self._window.values():
            while q and q[0][0] <= now - 0.10 + EPS:
                q.popleft()

    def _age(self, name, now):
        return max(0.0, now - self.timestamps.get(name, (-math.inf,))[0])

    def _signal(self, drone, now, switched, rot):
        if switched:
            # The task event is used only for cache management, never as a
            # feature. In particular, never difference two distinct targets.
            self._beacon = self._measured = None
            self._beacon_start = now
            self._lost_since = None
            self._streak = 0
            self.timestamps.pop("beacon", None)
            self._untimed.pop("beacon", None)
        packet = drone.get("beacon")
        t = self._accept("beacon", packet, now)
        self._measured = None
        if t is not None and t >= self._beacon_start - EPS:
            r, radius = packet.get("relative"), packet.get("radius")
            if _vector(r) and _finite(radius) and radius > 0:
                r = np.asarray(r, float)
                if self._beacon is not None:
                    dt = t - self._beacon[0]
                    if EPS < dt <= BEACON_TTL + EPS:
                        self._measured = (self._beacon[1] - r) / dt
                    else:
                        self._streak = 0
                        if self._lost_since is None:
                            self._lost_since = now
                self._beacon = (t, r, radius, packet.get("kind", ""))
                self._streak += 1
            else:
                self._beacon = None
        if "beacon" in drone and packet is None:
            self._beacon = None
        age = self._age("beacon", now)
        if self._beacon is None or age > BEACON_TTL + EPS:
            self._beacon = None
            self._streak = 0
            if self._lost_since is None:
                self._lost_since = now
        if self._streak >= 2:
            self._lost_since = None
        encoded = np.zeros(8, np.float32)
        encoded[7] = min(1, age / BEACON_TTL)
        if self._lost_since is not None:
            return encoded, 0.0, 0.0, "", False, now - self._lost_since > 3 + EPS
        _, r, radius, kind = self._beacon
        distance = float(np.linalg.norm(r))
        encoded[:3] = (r @ rot) / max(distance, 1e-6)
        encoded[3:7] = (
            min(distance / RANGE, 1),
            min(radius / 2, 1),
            kind == "transit",
            1,
        )
        return encoded, distance, radius, kind, True, False

    def observe(self, drone, now, previous, switched=False):
        self._ingest(drone, now)
        rot = rotation(self._rpy[None])[0].astype(np.float32)
        # Neighbor packets arrive in the body frame at acquisition. Keep the
        # last two policy intervals of estimated rotations for delayed frames.
        while self._frames and self._frames[0][0] < now - 0.20 - EPS:
            self._frames.popleft()
        if not self._frames or now > self._frames[-1][0]:
            self._frames.append((now, rot))
        beacon, d, radius, kind, locked, interrupted = self._signal(
            drone, now, switched, rot
        )

        ego = np.zeros(EXTENDED_EGO if self.extended else VELOCITY_EGO, np.float32)
        endpoints = []
        for i, name in enumerate(DIRECTIONS):
            t, value = self._tof.get(name, (-math.inf, 0))
            if now - t <= 0.10 + EPS:
                ego[i], ego[6 + i] = value / RANGE, 1
                endpoints.append(UNIT[i] * value)
        imu, flow, alt = (self._window[k] for k in ("imu", "flow", "alt"))
        if imu and now - imu[-1][0] <= 0.03 + EPS:
            ego[12:18] = np.mean([x for _, x in imu], axis=0) / (20, 20, 20, 5, 5, 5)
            ego[25] = 1
        reliable = (
            locked
            and self._measured is not None
            and self._age("beacon", now) <= 0.1 + EPS
        )
        previous_body = np.asarray(previous, np.float32) @ rot
        if reliable:
            velocity = (self._measured @ rot).astype(np.float32)
        elif self.acceleration:
            # An acceleration command cannot stand in for measured velocity.
            velocity = np.zeros(3, np.float32)
        else:
            velocity = previous_body.copy()
        if flow and now - flow[-1][0] <= 0.06 + EPS:
            ego[18:20] = np.mean([x for _, x in flow], axis=0) / 3
            velocity[:2] = flow[-1][1]
            ego[26] = 1
        if alt and now - alt[-1][0] <= 0.06 + EPS:
            t, height = alt[-1]
            ego[20] = height / RANGE
            if len(alt) > 1:
                ego[21] = (height - alt[0][1]) / (t - alt[0][0]) / 3
            ego[27] = 1
            # Downward ranging is gravity aligned even when pitching.
            endpoints.append(-height * rot[2])
        ego[22:25] = previous_body / (MAX_ACCEL if self.acceleration else 3)
        if self.extended:
            ego[34:37] = np.clip(velocity / 6, -2, 2)
            ego[37:40] = rot[2]  # world up in the gyro-derived FLU frame
        np.clip(ego[12:25], -2, 2, out=ego[12:25])

        scan_age, peer_age = self._age("lidar", now), self._age("neighbors", now)
        scan = self._latest.get("lidar") if scan_age <= 0.20 + EPS else None
        neighbors = self._latest.get("neighbors") if peer_age <= 0.20 + EPS else None
        lidar, mask, raw, corrupt = _cloud(scan, rot)
        peers_ok = isinstance(neighbors, (tuple, list))
        align = None
        if peers_ok and neighbors and peer_age > EPS:
            for t, old in self._frames:
                if abs(t + peer_age - now) <= EPS:
                    align = old.T @ rot
                    break
        peers, pmask, all_peers = _neighbors(neighbors if peers_ok else (), align)
        ego[28:34] = (
            scan is not None and not corrupt,
            peers_ok,
            min(scan_age / 0.2, 1),
            min(peer_age / 0.2, 1),
            min(len(raw) / RAYS, 1),
            min(len(all_peers) / MAX_PEERS, 1),
        )
        points = np.concatenate((raw, np.asarray(endpoints, np.float32).reshape(-1, 3)))
        features = {
            "lidar": lidar,
            "lidar_mask": mask,
            "neighbors": peers,
            "neighbors_mask": pmask,
            "ego": ego,
            "beacon": beacon,
        }
        return Observation(
            features,
            rot,
            points,
            all_peers,
            velocity,
            reliable,
            d,
            radius,
            kind,
            locked,
            interrupted,
            corrupt,
        )
