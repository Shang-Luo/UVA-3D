"""Platform-owned waypoint handover and automatic vertical flight."""

import math

import numpy as np

from .beacon import Signal
from .geometry import REST_HEIGHT
from .model import HZ, Waypoint
from .observations import body_points


def broadcast(point, receiver):
    if not isinstance(point, Waypoint):
        point = Waypoint(kind="transit", position=point, radius=0.4)
    return Signal(tuple(point.position - receiver), point.kind, point.radius)


def next_target(index, count, loop):
    if index + 1 < count:
        return index + 1
    if loop and count > 1:
        return 0
    return None


class Mission:
    """One receiver's progress. Horizontal navigation belongs to the script."""

    def __init__(self, waypoints, loop, ceiling=math.inf):
        self.waypoints = waypoints
        self.loop = loop
        self.ceiling = ceiling
        self.target = 0
        self.phase = "navigate"
        self.done = False
        self.velocity = np.zeros(3)

    def signal(self, position):
        return broadcast(self.waypoints[self.target], position)

    @property
    def manual(self):
        return self.phase == "navigate"

    def touchdown(self, now):
        self.velocity[:] = 0
        self.phase = "landed"
        self.touch_time = now

    def handover(self, position):
        index = next_target(self.target, len(self.waypoints), self.loop)
        self.velocity[:] = 0
        if index is None:
            self.done = True
            if self.phase != "landed":
                self.phase = "complete"
            return
        self.target = index
        if self.phase == "landed":
            self.phase = "takeoff"
            following = self.signal(position)
            rise = min(2.5, self.ceiling) - REST_HEIGHT
            if following.kind == "transit":
                rise = min(rise, following.relative[2])
            # The new beacon's vertical component decreases as we climb.
            self.lift_delta = following.relative[2] - rise

    def update(self, position, velocity, tick, control_tick, readings, lidar_offset):
        if self.done:
            return
        signal = self.signal(position)
        dx, dy, dz = signal.relative
        if self.manual:
            # Check on every physics step so short, fast crossings still count.
            if signal.kind == "transit":
                if math.hypot(dx, dy, dz) <= signal.radius:
                    self.handover(position)
                return
            if math.hypot(dx, dy) > signal.radius:
                return
            # Preserve the approach point (including off-centre landings).
            # A slight inset leaves room for tracking error near the rim.
            self.pad = np.array([dx, dy]) * 0.95
            self.phase = "braking"

        if not control_tick:
            return
        self.velocity[:] = 0
        if self.phase == "landed":
            if tick / HZ - self.touch_time >= 1:
                self.handover(position)
            return

        if self.phase == "takeoff":
            remaining = dz - self.lift_delta
            if self.obstructed(readings, lidar_offset, 0, remaining + 0.32):
                self.phase = "blocked"
                return
            if remaining <= 0.06:
                self.phase = "navigate"
                return
            self.velocity[2] = min(1.1, remaining * 1.6)
            return

        # Re-centre after braking before descending. Never disable collision
        # detection to snap an aircraft onto a landing pad.
        error = np.array([dx, dy]) - self.pad
        distance = np.linalg.norm(error)
        self.velocity[:2] = error * min(1.25, 1.0 / max(distance, 1e-6))
        if self.phase == "braking":
            if (
                math.hypot(dx, dy) > signal.radius
                or distance > min(0.08, signal.radius * 0.45)
                or np.linalg.norm(velocity) >= 0.13
            ):
                return
            self.phase = "descending"
        if self.obstructed(readings, lidar_offset, dz + 0.04, 0):
            self.phase = "blocked"
            return
        self.velocity[2] = -min(0.85, max(0.12, (-dz - REST_HEIGHT) * 1.4))

    @staticmethod
    def obstructed(readings, lidar_offset, low, high):
        scan = readings.get("lidar")
        if not scan:
            return False
        x, y, z = body_points(scan, lidar_offset).T
        return bool(((x * x + y * y <= 0.68**2) & (z >= low) & (z <= high)).any())
