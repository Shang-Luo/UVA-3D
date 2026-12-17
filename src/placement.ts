import { Vector3 } from "three";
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

export function placement(cursor: V, ground: boolean, anchors: V[]) {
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
    if (d > 100 + 1e-8) return;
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
