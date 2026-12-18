import {
  Vector3,
  Raycaster,
  Euler,
  Quaternion,
  type Object3D,
  type PerspectiveCamera,
} from "three";
import { containerPose } from "./container.ts";
import {
  MAP_HALF,
  obstacleSizes,
  type V,
  type Obstacle,
  type Kind,
} from "./types.ts";

// Give the ghost and the committed model the same ID, dimensions and appearance.
export function newObstacle(
  existing: Obstacle[],
  kind: Kind,
  [x, y, z]: V = [0, 0, 0],
): Obstacle {
  const ids = new Set(existing.map((o) => o.id));
  let number = 1;
  while (ids.has("OBJ-" + number)) number++;
  return { kind, x, y, z, ...obstacleSizes[kind], id: "OBJ-" + number };
}

export function modelAnchors(o: Obstacle): V[] {
  // Shapes with a continuous or irregular perimeter have one base anchor.
  if (o.kind === "column" || o.kind === "rock") return [[o.x, o.y, o.z]];
  const { center, rotation } = containerPose(o);
  const points: V[] = [];
  for (const i of [-1, 1])
    for (const j of [-1, 1])
      for (const k of [-1, 1]) {
        const p = new Vector3(
          (i * o.w) / 2,
          (k * o.h) / 2,
          (-j * o.d) / 2,
        ).applyEuler(rotation);
        points.push(
          [center[0] + p.x, center[1] - p.z, center[2] + p.y].map(
            (x) => +x.toFixed(8),
          ) as V,
        );
      }
  return points;
}

export function placement(
  cursor: V,
  ground: boolean,
  anchors: V[],
  visible: (p: V) => boolean = () => true,
) {
  const [x, y, z] = cursor;
  const nearby: V[] = [];
  let selected: V | undefined;
  let best = Infinity;
  function candidate(p: V) {
    if (
      Math.abs(p[0]) > MAP_HALF ||
      Math.abs(p[1]) > MAP_HALF ||
      p[2] < 0 ||
      p[2] > 60
    )
      return;
    const d = (p[0] - x) ** 2 + (p[1] - y) ** 2 + (p[2] - z) ** 2;
    if (d > 100 + 1e-8 || !visible(p)) return;
    nearby.push(p);
    if (d < best) {
      selected = p;
      best = d;
    }
  }
  anchors.forEach(candidate);
  if (ground && z <= 10) {
    for (let i = Math.ceil((x - 10) / 2); i <= (x + 10) / 2; i++)
      for (let j = Math.ceil((y - 10) / 2); j <= (y + 10) / 2; j++)
        candidate([2 * i, 2 * j, 0]);
  }
  return { nearby, selected };
}

// The index bits in modelAnchors encode the signs of X, Y and Z respectively.
type Face = { center: V; corners: V[] };
export function modelTargets(objects: Obstacle[]) {
  const anchors: V[] = [],
    faces: Face[] = [];
  for (const object of objects) {
    const points = modelAnchors(object);
    anchors.push(...points);
    if (points.length !== 8) continue;
    for (const bit of [4, 2, 1]) {
      for (const sign of [0, bit]) {
        const corners = points.filter((_, i) => (i & bit) === sign);
        const center = [0, 1, 2].map(
          (j) => corners.reduce((sum, c) => sum + c[j], 0) / 4,
        ) as V;
        faces.push({ center, corners });
      }
    }
  }
  return { anchors, faces };
}

// Filter before ranking. A hidden point must never attract the ghost, even
// when the pointer is directly over its screen projection.
export function visiblePlacement(
  cursor: V,
  ground: boolean,
  targets: ReturnType<typeof modelTargets>,
  camera: PerspectiveCamera,
  solids: Object3D[],
  width: number,
  height: number,
  drag?: { grid: boolean; free: boolean },
) {
  const ray = new Raycaster();
  const pointer = new Vector3(cursor[0], cursor[2], -cursor[1]).project(camera);
  const distances = new Map<V, number>();
  const visible = (point: V) => {
    const pos = new Vector3(point[0], point[2], -point[1]);
    const screen = pos.clone().project(camera);
    if (
      Math.max(Math.abs(screen.x), Math.abs(screen.y), Math.abs(screen.z)) > 1
    )
      return false;
    const delta = pos.sub(camera.position);
    // Stop just short of the surface so that a corner doesn't hide itself.
    ray.far = delta.length() - 1e-4;
    ray.near = camera.near;
    ray.set(camera.position, delta.normalize());
    if (solids.some((o) => ray.intersectObject(o, false).length > 0))
      return false;
    distances.set(
      point,
      Math.hypot(
        ((screen.x - pointer.x) * width) / 2,
        ((screen.y - pointer.y) * height) / 2,
      ),
    );
    return true;
  };
  const { nearby, selected: nearest } = placement(
    cursor,
    ground,
    targets.anchors,
    visible,
  );
  const faces: Face[] = [];
  let selected = nearest;
  if (drag) {
    let best = Infinity;
    selected = undefined;
    for (const p of nearby) {
      const model = targets.anchors.includes(p);
      if (model || !drag.grid) continue;
      const distance = distances.get(p)!;
      if (distance < best) {
        best = distance;
        selected = p;
      }
    }
  }
  let closest = 50;
  for (const face of targets.faces) {
    if (!face.corners.every((c) => distances.has(c)) || !visible(face.center))
      continue;
    const distance = distances.get(face.center)!;
    if (distance >= 50) continue;
    faces.push(face);
    if (distance < closest) {
      selected = face.center;
      closest = distance;
    }
  }
  // An explicitly pointed-at corner or grid intersection takes precedence.
  closest = Math.min(drag ? 14 : 6, closest);
  for (const point of nearby) {
    if (drag && !targets.anchors.includes(point)) continue;
    const distance = distances.get(point)!;
    if (distance < closest) {
      closest = distance;
      selected = point;
    }
  }
  return { nearby, selected: drag?.free ? undefined : selected, faces };
}

// Apply a world-space quarter turn towards the nearest camera-relative
// cardinal direction. Composition matters after the first flip.
export function flipRotation(o: Obstacle, code: string, azimuth: number): V {
  const quarter = Math.PI / 2;
  const direction = new Vector3(
    Number(code === "KeyD") - Number(code === "KeyA"),
    0,
    Number(code === "KeyS") - Number(code === "KeyW"),
  ).applyAxisAngle(
    new Vector3(0, 1, 0),
    Math.round(azimuth / quarter) * quarter,
  );
  const axis = new Vector3(direction.z, 0, -direction.x);
  const q = new Quaternion()
    .setFromAxisAngle(axis, quarter)
    .multiply(new Quaternion().setFromEuler(containerPose(o).rotation));
  const result = new Euler().setFromQuaternion(q, "YZX");
  return [result.x, -result.z, result.y].map(
    (n) => +((n / quarter) * 90).toFixed(8) || 0,
  ) as V;
}

export function translateGroup(
  objects: Obstacle[],
  indices: number[],
  lead: number,
  dest: V,
) {
  const origin = objects[lead];
  const delta = [dest[0] - origin.x, dest[1] - origin.y, dest[2] - origin.z];
  const next = objects.slice();
  for (const i of indices) {
    const o = objects[i];
    const [x, y, z] = [o.x, o.y, o.z].map((a, k) => +(a + delta[k]).toFixed(8));
    if (
      !Number.isFinite(x + y + z) ||
      Math.abs(x) > MAP_HALF ||
      Math.abs(y) > MAP_HALF ||
      z < 0 ||
      z > 60
    )
      return;
    next[i] = { ...o, x, y, z };
  }
  return next;
}

export const dimensions = ["w", "d", "h"] as const;
export function cornerAxes(o: Obstacle, corner: number) {
  const { rotation } = containerPose(o);
  return [
    new Vector3(1, 0, 0),
    new Vector3(0, 0, -1),
    new Vector3(0, 1, 0),
  ].map((v, i) =>
    v.multiplyScalar(corner & (4 >> i) ? 1 : -1).applyEuler(rotation),
  );
}

// Keep the opposite vertex fixed in world space. z stores the lowest
// elevation, not the geometric centre, so re-evaluate it after resizing.
export function resizeCorner(
  o: Obstacle,
  corner: number,
  axis: number,
  metres: number,
  snap: boolean,
) {
  const key = dimensions[axis];
  if (!metres || !Number.isFinite(metres)) return o;
  const size = o[key] + metres;
  const value = snap ? 2 * Math.round(size / 2) : +size.toFixed(2);
  if (size <= 0 || value < 0.1 || value > 80 || value === o[key]) return o;
  const resized = { ...o, [key]: value };
  const opposite = corner ^ 7;
  const fixed = modelAnchors(o)[opposite];
  const after = modelAnchors(resized)[opposite];
  const [x, y, z] = [o.x, o.y, o.z].map(
    (v, k) => +(v + fixed[k] - after[k]).toFixed(8),
  );
  if (Math.abs(x) > MAP_HALF || Math.abs(y) > MAP_HALF || z < 0 || z > 60)
    return o;
  return { ...resized, x, y, z };
}
