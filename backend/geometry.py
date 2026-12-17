"""Continuous sweeps of a compound quadrotor and batched scene ray intersections."""

import math
from itertools import product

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


_SIGNS = np.array(list(product((-1.0, 1.0), repeat=3)))
# Edges of the two end boxes plus the eight segments joining their vertices.
_EDGES = np.array(
    [(i, i + bit) for i in range(16) for bit in (1, 2, 4, 8) if not i & bit]
).T


def sweep_tilted(corners, p, v, r, h):
    """Intersect a vertical cylinder with a translating oriented box.

    In the cylinder frame the box sweeps a convex polytope. Clip to the
    cylinder's height slab, then measure the XY hull against its disk.
    """
    xy0 = corners - p
    pts = np.vstack((xy0, xy0 - v))
    z = pts[:, 2]
    if z.min() > h or z.max() < -h:
        return False
    projected = pts[abs(z) <= h, :2].tolist()
    a, b = _EDGES
    for level in (-h, h):
        cross = ((z[a] < level) & (z[b] > level)) | ((z[b] < level) & (z[a] > level))
        start = pts[a[cross]]
        diff = pts[b[cross]] - start
        t = (level - start[:, 2]) / diff[:, 2]
        projected.extend((start[:, :2] + t[:, None] * diff[:, :2]).tolist())
    xy = sorted(set(map(tuple, projected)))
    if len(xy) == 1:
        return math.hypot(*xy[0]) <= r

    def chain(vertices):
        hull = []
        for x, y in vertices:
            while len(hull) >= 2:
                i, j = hull[-2]
                k, l = hull[-1]
                if (k - i) * (y - j) > (l - j) * (x - i):
                    break
                hull.pop()
            hull.append((x, y))
        return hull[:-1]

    hull = chain(xy) + chain(reversed(xy))
    inside = len(hull) >= 3
    for i, (x, y) in enumerate(hull):
        u, w = hull[i - 1]
        if u * y - w * x < 0:
            inside = False
        dx, dy = x - u, y - w
        t = min(1, max(0, -(u * dx + w * dy) / max(dx * dx + dy * dy, 1e-24)))
        if (u + t * dx) ** 2 + (w + t * dy) ** 2 <= r * r:
            return True
    return inside


def sweep_crossed(p, v, r, h, axis, radius, length):
    """Sweep a vertical aircraft part past a horizontal finite cylinder.

    At time t each cylinder has a chord along the shared lateral direction.
    The two longest admissible chords must overlap. Their separation is
    convex in t, including the transitions between side and cap contacts.
    """
    a, b = clip_z(p[axis], v[axis], length + r)
    c, d = clip_z(p[2], v[2], radius + h)
    lo, hi = max(a, c), min(b, d)
    if lo > hi:
        return False
    side = 1 - axis

    def separation(t):
        dx = max(0, abs(p[axis] + t * v[axis]) - length)
        dz = max(0, abs(p[2] + t * v[2]) - h)
        return (
            abs(p[side] + t * v[side])
            - math.sqrt(max(0, r * r - dx * dx))
            - math.sqrt(max(0, radius * radius - dz * dz))
        )

    if min(separation(lo), separation(hi)) <= 1e-9:
        return True
    if not v.any():
        return False
    for _ in range(52):
        left, right = (2 * lo + hi) / 3, (lo + 2 * hi) / 3
        sl, sr = separation(left), separation(right)
        if min(sl, sr) <= 1e-9:
            return True
        if sl < sr:
            hi = right
        else:
            lo = left
    return separation((lo + hi) / 2) <= 1e-9


def cast_cylinder(origins, directions, center, axis, radius, length):
    """Ray interval in a finite cylinder aligned with any one world axis."""
    offset = origins - center
    u, v = (axis + 1) % 3, (axis + 2) % 3
    x, y, z = offset[:, u], offset[:, v], offset[:, axis]
    dx, dy, dz = directions[:, u], directions[:, v], directions[:, axis]
    a = dx * dx + dy * dy
    b = x * dx + y * dy
    c = x * x + y * y - radius * radius
    det = b * b - a * c
    root = np.sqrt(np.maximum(0, det))
    parallel, flat = a < 1e-24, np.abs(dz) < 1e-12
    denom = np.where(parallel, 1, a)
    low = np.where(parallel, -np.inf, (-b - root) / denom)
    high = np.where(parallel, np.inf, (-b + root) / denom)
    dz = np.where(flat, 1, dz)
    t1, t2 = (-length - z) / dz, (length - z) / dz
    enter = np.maximum(low, np.where(flat, -np.inf, np.minimum(t1, t2)))
    leave = np.minimum(high, np.where(flat, np.inf, np.maximum(t1, t2)))
    hit = np.where(parallel, c <= 0, det >= 0) & (~flat | (np.abs(z) <= length))
    return enter, leave, hit


def cast_box(origins, directions, center, axes, half):
    """Oriented box slab intersection in the box's own coordinates."""
    local = (origins - center) @ axes
    rays = directions @ axes
    parallel = np.abs(rays) < 1e-12
    divisor = np.where(parallel, 1, rays)
    a, b = (-half - local) / divisor, (half - local) / divisor
    enter = np.where(parallel, -np.inf, np.minimum(a, b)).max(axis=1)
    leave = np.where(parallel, np.inf, np.maximum(a, b)).min(axis=1)
    outside = (parallel & (np.abs(local) > half + 1e-10)).any(axis=1)
    return enter, leave, ~outside


class World:
    def __init__(self, scene):
        self.ids = [d.id for d in scene.drones]
        self.objects = scene.obstacles
        self.local_half = np.array(
            [(o.w / 2, (o.w if o.round else o.d) / 2, o.h / 2) for o in self.objects]
        ).reshape(-1, 3)
        angles = np.array([o.rotation for o in self.objects]).reshape(-1, 3)
        self.axes = rotation(np.deg2rad(angles))
        # Quarter turns only permute the world axes, including turned boxes.
        self.turned = np.any(angles % 90 != 0, axis=1)
        self.axes[~self.turned] = np.rint(self.axes[~self.turned])
        self.cylinder_axis = np.argmax(np.abs(self.axes[:, :, 2]), axis=1)
        # The conservative world bounds also feed the formation planner.
        self.half = np.einsum("ijk,ik->ij", np.abs(self.axes), self.local_half)
        self.centers = np.array([(o.x, o.y, o.z) for o in self.objects], float).reshape(
            -1, 3
        )
        self.centers[:, 2] += self.half[:, 2]
        self.tilted = {
            j: (_SIGNS * self.local_half[j]) @ self.axes[j].T
            for j in np.flatnonzero(self.turned & np.any(angles[:, :2] != 0, axis=1))
        }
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
            p = p - self.centers[j]
            if o.round and self.cylinder_axis[j] != 2:
                axis = self.cylinder_axis[j]
                if any(
                    sweep_crossed(p[k], v[k], r, h, axis, o.w / 2, o.h / 2)
                    for k, (_, _, _, r, h) in enumerate(PARTS)
                ):
                    return self.ids[i], o.id
                continue
            if j in self.tilted:
                if any(
                    sweep_tilted(self.tilted[j], p[k], v[k], r, h)
                    for k, (_, _, _, r, h) in enumerate(PARTS)
                ):
                    return self.ids[i], o.id
                continue
            if self.turned[j]:
                p, v = p @ self.axes[j], v @ self.axes[j]
            w, d, l = self.local_half[j] if self.turned[j] else self.half[j]
            for k, (_, _, _, r, h) in enumerate(PARTS):
                if sweep(
                    p[k],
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
            w, dep, half_height = self.half[j]
            tx = o.x - x
            ty = o.y - y
            t1 = (o.z - z) * invz
            t2 = (o.z + 2 * half_height - z) * invz
            if self.turned[j]:
                enter, leave, hit = cast_box(
                    origins,
                    directions,
                    self.centers[j],
                    self.axes[j],
                    self.local_half[j],
                )
            elif o.round:
                enter, leave, hit = cast_cylinder(
                    origins,
                    directions,
                    self.centers[j],
                    self.cylinder_axis[j],
                    o.w / 2,
                    o.h / 2,
                )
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
