import {
  Euler,
  Matrix4,
  Vector3,
  type PerspectiveCamera,
  type Object3D,
} from "three";
import type { Obstacle, V } from "./types.ts";

const DEG = Math.PI / 180;

// Rz(yaw) Ry(pitch) Rx(roll) expressed in Three's (east, up, -north) basis.
export function containerPose(o: Obstacle) {
  const [x, y, z] = o.rotation ?? [0, 0, 0];
  const rotation = new Euler(x * DEG, z * DEG, -y * DEG, "YZX");
  const m = new Matrix4().makeRotationFromEuler(rotation).elements;
  const depth = o.kind === "column" || o.kind === "rock" ? o.w : o.d;
  const extent =
    (Math.abs(m[1]) * o.w + Math.abs(m[5]) * o.h + Math.abs(m[9]) * depth) / 2;
  const center: V = [o.x, o.y, o.z + extent];
  return { rotation, center };
}

export function cuboid(o?: Obstacle) {
  return o?.kind === "container" || o?.kind === "box";
}
export function placeObstacle(g: Object3D, o: Obstacle) {
  const { rotation, center } = containerPose(o);
  g.rotation.copy(rotation);
  g.position.set(center[0], center[2], -center[1]);
  if (cuboid(o)) g.scale.set(o.w, o.h, o.d);
}

export const planes = ["YOZ", "ZOX", "XOY"];
export type RingPoint = [number, number, number];
const steps = 120;
export function ringFrames(o: Obstacle) {
  const { center, rotation } = containerPose(o);
  // All three circles fit within the inscribed sphere of the current box.
  const extent = Math.min(o.w, o.h, o.d) * 0.455;
  return planes.map((_, axis) => {
    // Each ring follows the preceding axes of the Z-Y-X rotation, so
    // dragging it really turns the model about the displayed normal.
    const frame = new Euler(
      0,
      axis === 2 ? 0 : rotation.y,
      axis === 0 ? rotation.z : 0,
      "YZX",
    );
    // Leave both handles accessible when pitch aligns the X and Z axes.
    const radius =
      axis === 0 && Math.abs(Math.cos(rotation.z)) < 0.2
        ? extent * 0.7
        : extent;
    const basis = [
      new Vector3(1, 0, 0),
      new Vector3(0, 0, -1),
      new Vector3(0, 1, 0),
    ].map((v) => v.applyEuler(frame));
    return {
      origin: new Vector3(center[0], center[2], -center[1]),
      orientation: new Matrix4().makeBasis(
        basis[(axis + 1) % 3],
        basis[(axis + 2) % 3],
        basis[axis],
      ),
      radius,
    };
  });
}

export function projectRings(
  camera: PerspectiveCamera,
  o: Obstacle,
  width: number,
  height: number,
) {
  return ringFrames(o).map(({ origin, orientation, radius }) => {
    const ring: RingPoint[] = [];
    for (let j = 0; j < steps; j++) {
      const t = (j * 2 * Math.PI) / steps;
      const screen = new Vector3(radius * Math.cos(t), radius * Math.sin(t), 0)
        .applyMatrix4(orientation)
        .add(origin)
        .project(camera);
      ring.push([
        ((screen.x + 1) * width) / 2,
        ((1 - screen.y) * height) / 2,
        screen.z,
      ]);
    }
    return ring;
  });
}

export function wrap(degrees: number) {
  return ((((degrees + 180) % 360) + 360) % 360) - 180;
}

// Project onto individual segments, including edge-on circles. Continuity
// breaks ties between the front and back halves at grazing camera angles.
function sampleRing(ring: RingPoint[], x: number, y: number, last?: number) {
  let depth = Infinity,
    best = Infinity,
    angle = 0;
  ring.forEach(([a, b, z], i) => {
    const next = ring[(i + 1) % ring.length];
    const u = next[0] - a,
      v = next[1] - b;
    const t = Math.max(
      0,
      Math.min(1, ((x - a) * u + (y - b) * v) / Math.max(1e-12, u * u + v * v)),
    );
    const candidate = (360 * (i + t)) / ring.length;
    const distance =
      (a + t * u - x) ** 2 +
      (b + t * v - y) ** 2 +
      (last === undefined ? 0 : (wrap(candidate - last) * 0.005) ** 2);
    const atDepth = z + t * (next[2] - z);
    if (
      distance < best - 1e-8 ||
      (Math.abs(distance - best) < 1e-8 && atDepth < depth)
    ) {
      depth = atDepth;
      angle = candidate;
      best = distance;
    }
  });
  return { angle, depth, distance: best };
}

export function ringAngle(
  ring: RingPoint[],
  x: number,
  y: number,
  last?: number,
) {
  return sampleRing(ring, x, y, last).angle;
}

// Outside the painted tubes the hit bands still allow a few pixels of
// tolerance. Use the nearest centreline, resolving ties by camera depth.
export function pickRing(rings: RingPoint[][], x: number, y: number) {
  const hits = rings.map((ring, i) => ({ ...sampleRing(ring, x, y), i }));
  return hits.sort((a, b) => a.distance - b.distance || a.depth - b.depth)[0].i;
}

export function turn(start: number, delta: number, snap: boolean) {
  if (Math.abs(delta) < 0.1) return start;
  const value = start + delta;
  return +wrap(
    snap ? 10 * Math.sign(value) * Math.round(Math.abs(value) / 10) : value,
  ).toFixed(2);
}
