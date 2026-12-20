"""Legacy speed-controller reference, retained for its isolated regression tests.

Acceleration training, evaluation, and data collection never load this module.
"""

from __future__ import annotations

import math
from typing import TYPE_CHECKING

import numpy as np

from backend.engine import CONTROL_TICKS, MAX_ACCEL
from backend.geometry import REACH
from backend.model import HZ
from backend.sensors import BEAMS

if TYPE_CHECKING:
    from .adapter import Observation

STEP = CONTROL_TICKS / HZ
MAX_XY, MAX_Z = 2.0, 1.0
ACC_XY, ACC_Z = 2.0, 1.0
MARGIN = 0.10  # m beyond the rotating airframe
LATENCY = 0.15  # s, plus observed packet age
MAX_BEAM_GAP = math.cos(math.radians(20))
SCALES = (1.0, 0.75, 0.5, 0.25, 0.0)


def _limit(vector, maximum):
    return vector * min(1.0, maximum / max(1e-9, float(np.linalg.norm(vector))))


def _nominal(action, obs, previous):
    desired = np.zeros(3, dtype=np.float32)
    if obs.locked:
        body = np.asarray(action, dtype=np.float32).copy()
        if obs.kind not in ("transit", "land"):
            # Unknown mission type: approach and hold, never infer a landing.
            body = (
                obs.features["beacon"][:3].copy()
                if obs.distance > obs.radius
                else desired
            )
        body[:2] = _limit(body[:2], 1.0) * MAX_XY
        body[2] = np.clip(body[2], -1, 1) * MAX_Z
        desired[:] = obs.rotation @ body
        # Pitch and roll can redistribute the body limits across ENU axes.
        desired[:2] = _limit(desired[:2], MAX_XY)
        desired[2] = np.clip(desired[2], -MAX_Z, MAX_Z)

    delta = desired - previous
    delta[:2] = _limit(delta[:2], STEP * ACC_XY)
    delta[2] = np.clip(delta[2], -STEP * ACC_Z, STEP * ACC_Z)
    command = previous + delta
    if obs.locked:
        remaining = max(0.0, obs.distance - 0.5 * obs.radius)
        command = _limit(command, math.sqrt(2 * min(ACC_XY, ACC_Z) * remaining))
    return command


def _brake_time_factor(speed, direction):
    """Distance after latency is speed * factor.

    Use v²/(2a) with separate vertical and horizontal limits. At low speeds
    Engine's proportional velocity loop (gain 4/s) coasts up to v/4 metres
    after a zero command. See the simulator calibration test.
    """
    return max(0.25, speed / (2 * ACC_XY), speed * abs(direction[2]) / (2 * ACC_Z))


def _blocked(points, delta, radius):
    """Segment vs sensor points, allowing escape from an existing margin overlap."""
    if not len(points):
        return False
    length2 = np.sum(delta * delta, axis=-1)
    along = np.sum(points * delta, axis=-1)
    t = np.clip(along / np.maximum(length2, 1e-12), 0, 1)
    nearest = points - t[:, None] * delta
    return np.any((along > 0) & (np.sum(nearest * nearest, axis=-1) <= radius**2))


def _peers_block(peers, measured, velocity, delay):
    # Peer velocities are relative to the *measured* drone. Reconstruct their
    # constant velocities in local world axes before subtracting our own path.
    if not len(peers):
        return False
    peer_velocity = peers[:, 3:] + measured
    # Approximate the controller response during latency, then brake to rest.
    # A candidate turn cannot instantly eliminate closing speed. Equally, a
    # projected conflict at hover must not veto a viable evasive command.
    response = (velocity - measured) * (1 - math.exp(-4 * delay))
    reached = measured + _limit(response, MAX_ACCEL * delay)
    offset = (measured + reached) * (0.5 * delay)
    speed = float(np.linalg.norm(reached))
    factor = _brake_time_factor(speed, reached / max(1e-9, speed))
    fraction = np.linspace(0, 1, 5)
    times = delay + 2 * factor * fraction
    path = offset + (factor * (2 * fraction - fraction**2))[:, None] * reached
    times = np.r_[0, times, max(2.0, times[-1])]
    path = np.vstack((np.zeros(3), path, path[-1]))
    relative = peers[:, None, :3] + times[:, None] * peer_velocity[:, None] - path
    starts = relative[:, :-1].reshape(-1, 3)
    delta = -np.diff(relative, axis=1).reshape(-1, 3)
    return _blocked(starts, delta, 2 * REACH + MARGIN)


def _clearance(points, peers):
    static = np.linalg.norm(points, axis=1).min(initial=np.inf) - REACH
    moving = np.linalg.norm(peers[:, :3], axis=1).min(initial=np.inf) - 2 * REACH
    return float(min(static, moving))


def nominal_only(action, observation: Observation, previous):
    """Experiment D in the simulator: measure clearance without changing the command."""
    command = _nominal(action, observation, np.asarray(previous, dtype=np.float32))
    return command, command, "", _clearance(observation.points, observation.peers)


def enforce(action, observation: Observation, previous):
    """Return nominal ENU, safe ENU, intervention reason, and observed clearance."""
    obs = observation
    ego = obs.features["ego"]
    command = _nominal(action, obs, np.asarray(previous, dtype=np.float32))
    zero = np.zeros(3, dtype=np.float32)
    clearance = _clearance(obs.points, obs.peers)
    if not ego[28] or obs.lidar_corrupt or not ego[25] or not ego[26]:
        return command, zero, "coverage", clearance

    # Work in ENU axes relative to the drone. No absolute pose is needed.
    points = obs.points @ obs.rotation.T
    peers = obs.peers.reshape(-1, 3) @ obs.rotation.T
    peers = peers.reshape(-1, 6)
    measured = obs.rotation @ obs.velocity
    delay = LATENCY + 0.20 * max(ego[30], ego[31] if len(peers) else 0.0)
    estimates = [measured]
    if not obs.vertical_reliable:
        # The sign is unknown too. Bound both ascent and descent.
        estimates.extend(np.array([*measured[:2], z]) for z in (-MAX_Z, MAX_Z))
    upper = max(float(np.linalg.norm(v)) for v in estimates)

    def unsafe(velocity):
        speed = float(np.linalg.norm(velocity))
        direction = velocity / speed if speed > 1e-6 else zero
        if speed > 1e-6 and np.max(BEAMS @ (obs.rotation.T @ direction)) < MAX_BEAM_GAP:
            return "coverage"
        bound = max(speed, upper)
        factor = _brake_time_factor(bound, direction)
        delta = direction * (bound * (delay + factor))
        if _blocked(points, delta, REACH + MARGIN):
            return "obstacle"
        return ""

    # Scaling a target down to zero cannot erase the current stopping path.
    for v in estimates:
        if problem := unsafe(v):
            return (
                command,
                zero,
                "coverage" if problem == "coverage" else "emergency_brake",
                clearance,
            )
    for scale in SCALES:
        candidate = scale * command
        problem = unsafe(candidate)
        if not problem and not any(
            _peers_block(peers, v, candidate, delay) for v in estimates
        ):
            reason = "" if scale == 1 else f"scaled_{scale:g}"
            return command, candidate, reason, clearance
        if problem == "coverage":
            return command, zero, problem, clearance
    return command, zero, "emergency_brake", clearance
