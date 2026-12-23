"""A sensor-only, longitudinal brake for velocity setpoints. No map or goal."""

import numpy as np

from backend.engine import MAX_ACCEL
from backend.geometry import REACH

from .safety import STEP, _blocked


class Brake:
    def __init__(self):
        self.active = False

    def apply(self, body, obs):
        v = obs.velocity
        change = (body - v) * 4
        change *= min(1.0, MAX_ACCEL / max(1e-9, float(np.linalg.norm(change))))
        next_v = v + STEP * change
        displacement = (v + next_v) * (0.5 * STEP)
        speed = float(np.linalg.norm(next_v))
        # The velocity servo coasts up to v/4 m near rest. Probe only rays
        # ahead along the candidate motion, not a sphere around the vehicle.
        stop = next_v * (0.2 + max(0.25, speed / 6))
        # Reserve the extra gap *along* the path. Inflating the transverse
        # radius would keep braking during safe parallel motion beside a wall.
        stop += next_v / max(speed, 1e-9) * (0.25 + (0.15 if self.active else 0))
        self.active = bool(
            _blocked(obs.points, displacement, REACH)
            or _blocked(obs.points - displacement, stop, REACH)
        )
        if not self.active:
            return body, ""
        # A zero velocity setpoint commands braking with the simulator's
        # bounded proportional loop. Never inject a transverse direction.
        if np.linalg.norm(v) < 0.1:
            return np.zeros_like(body), "near_rest"
        return np.zeros_like(body), "swept_brake"
