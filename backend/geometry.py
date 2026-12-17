"""Continuous sweeps of a compound quadrotor and batched scene ray intersections."""

import math

import numpy as np

from .model import AIRFRAME

# Metres in the same frame as the mesh. Keep 3 mm clearance around each rotor.
MOTOR = AIRFRAME["motorOffset"]
ROTOR = AIRFRAME["rotorRadius"] + 0.003
SCALE = AIRFRAME["modelScale"]
# local x,y,z, radius, half-height
PARTS = np.array(
    [(0, 0, -0.04 * SCALE, 0.46 * SCALE, 0.31 * SCALE)]
    + [
        (a * r, b * r, z, rad, h)
        for a in (-1, 1)
        for b in (-1, 1)
        for r, z, rad, h in (
            (0.315 * SCALE, 0.01 * SCALE, 0.135 * SCALE, 0.09 * SCALE),
            (MOTOR, 0.10 * SCALE, ROTOR, 0.15 * SCALE),
        )
    ]
)
REST_HEIGHT = float(max(PARTS[:, 4] - PARTS[:, 2]))
# Conservative radius for all attitudes, including the height of each part.
REACH = max(math.hypot(x, y, z) + math.hypot(r, h) for x, y, z, r, h in PARTS)


def rotation(rpy):
    """Batch rotation matrices, body (forward, left, up) to ENU."""
    a, b, c = np.cos(rpy).T
    x, y, z = np.sin(rpy).T
    return np.array(
        [
            [b * c, x * y * c - a * z, a * y * c + x * z],
            [b * z, x * y * z + a * c, a * y * z - x * c],
            [-y, x * b, a * b],
        ]
    ).transpose(2, 0, 1)


def clip_z(p, v, h):
    if abs(v) < 1e-12:
        return (0.0, 1.0) if abs(p) <= h else (1.0, 0.0)
    t1, t2 = (-h - p) / v, (h - p) / v
    return max(0, min(t1, t2)), min(1, max(t1, t2))


def sweep(p, v, r, h, rect=None):
    """Clip the segment to vertical overlap, then minimize 2-D distance.
    Rounded box corners use Euclidean distance, not an expanded AABB.
    """
    lo, hi = clip_z(p[2], v[2], h)
    if lo > hi:
        return False
    x, y = p[:2]
    dx, dy = v[:2]
    if rect is None:
        t = max(lo, min(hi, -(x * dx + y * dy) / max(1e-20, dx * dx + dy * dy)))
        return (x + t * dx) ** 2 + (y + t * dy) ** 2 <= r * r
    # Split at each box edge. In each interval squared distance is quadratic.
    w, d = rect
    cuts = [lo, hi]
    for a, b, l in ((x, dx, w), (y, dy, d)):
        if abs(b) > 1e-12:
            cuts += [t for t in ((-l - a) / b, (l - a) / b) if lo < t < hi]
    cuts.sort()
    for l, u in zip(cuts, cuts[1:]):
        m = (l + u) * 0.5
        ax, ay = x + m * dx, y + m * dy
        qx, bx = (x - math.copysign(w, ax), dx) if abs(ax) > w else (0.0, 0.0)
        qy, by = (y - math.copysign(d, ay), dy) if abs(ay) > d else (0.0, 0.0)
        t = max(l, min(u, -(qx * bx + qy * by) / max(1e-20, bx * bx + by * by)))
        if (qx + bx * t) ** 2 + (qy + by * t) ** 2 <= r * r:
            return True
    return False


class World:
    def __init__(self, scene):
        self.ids = [d.id for d in scene.drones]
        self.objects = scene.obstacles
        self.centers = np.array(
            [(o.x, o.y, o.z + o.h / 2) for o in self.objects]
        ).reshape(-1, 3)
        self.half = np.array(
            [(o.w / 2, (o.w if o.round else o.d) / 2, o.h / 2) for o in self.objects]
        ).reshape(-1, 3)
        self.pairs = np.triu_indices(len(self.ids), 1)

    def collision(self, old, pos, prev_rot, rot):
        delta = np.abs(pos - old)
        mid = (old + pos) * 0.5
        # Broad phase. Only expand parts for nearby pairs.
        bodies = {}

        def parts(i):
            if i not in bodies:
                start = PARTS[:, :3] @ prev_rot[i].T + old[i]
                bodies[i] = (start, PARTS[:, :3] @ rot[i].T + pos[i] - start)
            return bodies[i]

        for i in np.where(np.minimum(pos[:, 2], old[:, 2]) < REACH)[0]:
            p, v = parts(i)
            if (np.minimum(p[:, 2], p[:, 2] + v[:, 2]) <= PARTS[:, 4]).any():
                return self.ids[i], "地面"
        near = (
            np.abs(mid[:, None] - self.centers)
            <= self.half + REACH + delta[:, None] * 0.5
        ).all(axis=2)
        for i, j in zip(*np.nonzero(near)):
            p, v = parts(i)
            o = self.objects[j]
            for k, (_, _, _, r, h) in enumerate(PARTS):
                w, d, l = self.half[j]
                if sweep(
                    p[k] - self.centers[j],
                    v[k],
                    r + w if o.round else r,
                    h + l,
                    None if o.round else (w, d),
                ):
                    return self.ids[i], o.id
        a, b = self.pairs
        close = (
            np.abs(mid[a] - mid[b]) <= 2 * REACH + (delta[a] + delta[b]) * 0.5
        ).all(axis=1)
        for i, j in zip(a[close], b[close]):
            p, v = parts(i)
            q, u = parts(j)
            for k, pk in enumerate(PARTS):
                for l, pl in enumerate(PARTS):
                    if sweep(p[k] - q[l], v[k] - u[l], pk[3] + pl[3], pk[4] + pl[4]):
                        return self.ids[i], self.ids[j]
        return None

    def cast(self, origins, directions, owners, pos, limit):
        """Nearest hit per unit ray. Surface ids: -1 sky, 0 floor, 1..n shapes, -2 UAV."""
        d = np.where(abs(directions) < 1e-10, 1e-10, directions)
        inv = 1.0 / d
        x, y, z = origins.T
        dx, dy, dz = d.T
        invx, invy, invz = inv.T
        t0 = -z * invz
        ok = (t0 >= 0) & (t0 <= limit)
        dist = np.where(ok, t0, limit)
        ids = np.where(ok, 0, -1)
        a = dx * dx + dy * dy
        # Cull distant objects before testing every beam. Keep original surface IDs.
        lower = origins.min(axis=0) - limit
        upper = origins.max(axis=0) + limit
        nearby = (
            (self.centers + self.half >= lower) & (self.centers - self.half <= upper)
        ).all(axis=1)
        for j in np.flatnonzero(nearby):
            o = self.objects[j]
            w, dep, _ = self.half[j]
            tx = o.x - x
            ty = o.y - y
            t1 = (o.z - z) * invz
            t2 = (o.z + o.h - z) * invz
            if o.round:
                b = tx * dx + ty * dy
                det = b * b - a * (tx * tx + ty * ty - w * w)
                root = np.sqrt(np.maximum(0, det))
                enter = np.maximum((b - root) / a, np.minimum(t1, t2))
                leave = np.minimum((b + root) / a, np.maximum(t1, t2))
                hit = det >= 0
            else:
                x1, x2 = (tx - w) * invx, (tx + w) * invx
                y1, y2 = (ty - dep) * invy, (ty + dep) * invy
                enter = np.maximum(
                    np.maximum(np.minimum(x1, x2), np.minimum(y1, y2)),
                    np.minimum(t1, t2),
                )
                leave = np.minimum(
                    np.minimum(np.maximum(x1, x2), np.maximum(y1, y2)),
                    np.maximum(t1, t2),
                )
                hit = True
            t = np.maximum(enter, 0.0)
            ok = hit & (leave >= t) & (t < dist)
            dist[ok] = t[ok]
            ids[ok] = j + 1
        for j, (px, py, pz) in enumerate(pos):
            # Ellipsoid approximating the visible fuselage.
            ux, uy, uz = px - x, py - y, pz - z
            b = ux * dx + uy * dy + 4 * uz * dz
            aa = a + 4 * dz * dz
            det = b * b - aa * (ux * ux + uy * uy + 4 * uz * uz - (0.55 * SCALE) ** 2)
            t = (b - np.sqrt(np.maximum(0, det))) / aa
            ok = (owners != j) & (det >= 0) & (t > 0) & (t < dist)
            dist[ok] = t[ok]
            ids[ok] = -2
        return dist, ids
