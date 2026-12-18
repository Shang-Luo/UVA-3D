"""Multi-rate virtual instruments, using a shared, deterministic simulation clock."""

import numpy as np

from .model import AIRFRAME, AXES, HZ

az, el = np.meshgrid(
    np.arange(72) * np.pi / 36, np.deg2rad([-35, -22, -12, -5, 0, 8, 18, 30])
)
BEAMS = np.stack(
    [np.cos(el) * np.cos(az), np.cos(el) * np.sin(az), np.sin(el)], -1
).reshape(-1, 3)
# The virtual LiDAR ignores its own airframe, as for the other rays. Add
# polar returns to see a small object directly beneath the landing gear or
# above the rotors. The same beam pattern is used with every controller.
phi = np.arange(8) * np.pi / 4
polar = np.stack(
    [np.cos(phi), np.sin(phi), np.full_like(phi, np.tan(np.deg2rad(70)))], -1
)
polar /= np.linalg.norm(polar, axis=1, keepdims=True)
BEAMS = np.vstack([BEAMS, polar, -polar, [0, 0, 1], [0, 0, -1]])
WIDTH, HEIGHT = 32, 24


def frustum(direction):
    fwd = np.array(AXES[direction])
    up = np.array([0, 0, 1]) if not fwd[2] else np.array([1, 0, 0])
    u, v = np.meshgrid(
        (np.arange(WIDTH) + 0.5 - WIDTH / 2) / (WIDTH / 2),
        (HEIGHT / 2 - np.arange(HEIGHT) - 0.5) / (WIDTH / 2),
    )
    rays = fwd + u.reshape(-1, 1) * np.cross(fwd, up) + v.reshape(-1, 1) * up
    return rays / np.linalg.norm(rays, axis=1, keepdims=True)


CAM = {d: frustum(d) for d in AXES}
COLORS = {
    "column": [242, 155, 65],
    "container": [214, 94, 43],
    "box": [119, 146, 163],
    "rock": [192, 133, 96],
}


def due(tick, hz):
    return tick == 0 or tick * hz // HZ != (tick - 1) * hz // HZ


def sample(sim):
    p, v, r, t = sim.pos, sim.vel, sim.rot, sim.tick
    now = t / HZ
    if sim.cfg.vision.enabled and due(t, sim.cfg.vision.hz):
        sim.vision = dict(
            time=now,
            poses={
                k: dict(position=p[i].tolist(), rpy=sim.rpy[i].tolist())
                for i, k in enumerate(sim.world.ids)
            },
        )
    rays = []
    for i, drone in enumerate(sim.cfg.drones):
        data = sim.readings[i]
        cameras = {}
        for k, config in drone.sensors.items():
            if not config.enabled or not due(t, config.hz):
                continue
            out = data[k] = dict(time=now)
            # Retain every light-weight measurement since the last control command.
            if sim.cfg.algorithm == "custom" and k not in ("lidar", "depth", "rgb"):
                sim.history[i].setdefault(k, []).append(out)
            if k == "imu":
                out.update(
                    acceleration=((sim.acc[i] + (0, 0, 9.80665)) @ r[i]).tolist(),
                    gyro=sim.gyro[i].tolist(),
                )
            elif k == "flow":
                out["velocity"] = (v[i] @ r[i])[:2].tolist()
            elif k in ("tof", "alt", "lidar"):
                dirs = config.directions if k == "tof" else ["down"]
                local = BEAMS if k == "lidar" else np.array([AXES[d] for d in dirs])
                rays.append((i, k, dirs, local if k == "alt" else local @ r[i].T, out))
            elif k in ("neighbors", "uwb", "radio"):
                peers = []
                for j, name in enumerate(sim.world.ids):
                    if i == j:
                        continue
                    delta = p[j] - p[i]
                    length = float(np.linalg.norm(delta))
                    if k == "neighbors" and length <= 40:
                        peers.append(
                            dict(
                                id=name,
                                position=(delta @ r[i]).tolist(),
                                velocity=((v[j] - v[i]) @ r[i]).tolist(),
                            )
                        )
                    if k == "uwb" and length <= 80:
                        peers.append(dict(id=name, distance=length))
                    if (
                        k == "radio"
                        and length < 100
                        and sim.cfg.drones[j].sensors["radio"].enabled
                    ):
                        peers.append(
                            dict(
                                id=name,
                                quality=round(1 - (length / 100) ** 1.3, 4),
                                message=sim.messages[j],
                            )
                        )
                out["peers"] = peers
            elif k in ("rgb", "depth"):
                out["images"] = {}
                for direction in config.directions:
                    cameras.setdefault(direction, {})[k] = out["images"]
            elif k == "gps":
                out.update(position=p[i].tolist(), velocity=v[i].tolist())
            elif k == "baro":
                pressure = 101325 * max(0.0, 1 - p[i, 2] / 44330.0) ** 5.255
                out.update(
                    pressure=pressure,
                    height=44330 * (1 - (pressure / 101325) ** (1 / 5.255)),
                )
            elif k == "mag":
                out["field"] = (np.array([2, 29, -38]) @ r[i]).tolist()
        for d, target in cameras.items():
            rays.append((i, "camera", d, CAM[d] @ r[i].T, target))
    if not rays:
        return
    owners = np.repeat([x[0] for x in rays], [len(x[3]) for x in rays])
    origins = p[owners].copy()
    cursor = 0
    for i, k, dirs, vec, out in rays:
        n = len(vec)
        if k == "lidar":
            sim.lidar_offsets[i] = r[i, :, 2] * AIRFRAME["lidarHeight"]
            origins[cursor : cursor + n] += sim.lidar_offsets[i]
        cursor += n
    dist, faces = sim.world.cast(
        origins, np.concatenate([x[3] for x in rays]), owners, p, 60.0
    )
    cursor = 0
    for i, k, dirs, vec, out in rays:
        ix = slice(cursor, cursor + len(vec))
        cursor += len(vec)
        depth = dist[ix]
        ids = faces[ix]
        if k == "lidar":
            keep = ids != -1
            out.update(
                origin=origins[ix.start].tolist(),
                points=(vec[keep] * depth[keep, None]).round(4).tolist(),
            )
        elif k == "alt":
            out["distance"] = float(depth[0]) if ids[0] != -1 else None
        elif k == "tof":
            out["distance"] = {
                d: float(m) if j != -1 else None for d, m, j in zip(dirs, depth, ids)
            }
        else:
            if "rgb" in out:
                palette = (
                    [[216, 187, 144]]
                    + [COLORS[o.kind] for o in sim.cfg.obstacles]
                    + [[46, 57, 67], [148, 202, 238]]
                )
                rgb = np.array(palette)[ids].astype(float)
                xyz = origins[ix] + vec * depth[:, None]
                grid = (np.abs(xyz[:, :2] % 2 - 1) > 0.94).any(axis=1)
                rgb[grid & (ids == 0)] *= 0.84
                rgb[ids != -1] *= 1 - 0.004 * depth[ids != -1, None]
                out["rgb"][dirs] = rgb.astype(int).reshape(HEIGHT, WIDTH, 3).tolist()
            if "depth" in out:
                out["depth"][dirs] = (
                    np.where(ids == -1, 0, depth)
                    .round(3)
                    .reshape(HEIGHT, WIDTH)
                    .tolist()
                )
