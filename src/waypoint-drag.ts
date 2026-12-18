import { Vector3, type PerspectiveCamera } from "three";
import { MAP_HALF, type V, type Waypoint } from "./types.ts";

export const AXES = ["X", "Y", "Z"] as const;
// ENU is rendered as Three.js (east, up, -north).
const basis = [
  new Vector3(1, 0, 0),
  new Vector3(0, 0, -1),
  new Vector3(0, 1, 0),
];
export const slots = [45, 15, -15, -45, 135, 165, 195, 225];
export type Handle = {
  angle: number;
  scale: number;
  depthRate: number;
  segment: "inner" | "outer" | "full";
};

export function projectAxes(
  camera: PerspectiveCamera,
  [x, y, z]: V,
  width: number,
  height: number,
  directions = basis,
) {
  const origin = new Vector3(x, z, -y);
  const ndc = origin.clone().project(camera);
  const view = origin.applyMatrix4(camera.matrixWorldInverse);
  const depth = -view.z;
  if (depth <= camera.near || depth > camera.far) return null;
  const px = (height * camera.projectionMatrix.elements[5]) / (2 * depth);
  const handles: Handle[] = directions.map((b, i) => {
    const d = b.clone().transformDirection(camera.matrixWorldInverse);
    const dx = d.x + (view.x * d.z) / depth;
    const dy = -(d.y + (view.y * d.z) / depth);
    const length = Math.hypot(dx, dy);
    // Near an end-on view the projected line is effectively a point.
    // Use a screen handle with bounded sensitivity in this case.
    const endOn = length < 0.18;
    return {
      segment: "full",
      angle: endOn ? [-0.2, -2.35, -0.78][i] : Math.atan2(dy, dx),
      scale: px * (endOn ? 1 : length),
      depthRate: endOn ? 0 : d.z / depth,
    };
  });
  // Collinear projections must stay on the same line. Split it into two
  // draggable segments instead of rotating the handle away from its axis.
  for (let i = 0; i < handles.length; i++) {
    for (const other of handles.slice(i + 1)) {
      if (Math.cos(handles[i].angle - other.angle) > Math.cos(Math.PI / 8)) {
        handles[i].segment = "outer";
        other.segment = "inner";
      }
    }
  }
  return {
    x: ((ndc.x + 1) * width) / 2,
    y: ((1 - ndc.y) * height) / 2,
    handles,
  };
}

export function axisDistance(h: Handle, dx: number, dy: number) {
  const along = dx * Math.cos(h.angle) + dy * Math.sin(h.angle);
  if (Math.abs(along) < 1) return 0;
  // Invert the perspective change in pixels per metre as depth varies.
  return along / Math.max(h.scale * 0.05, h.scale + along * h.depthRate);
}

export function dragPosition(
  point: Waypoint | { kind: "container" | "ceiling"; position: V },
  axis: number,
  h: Handle,
  dx: number,
  dy: number,
  snap: boolean,
): V {
  const position = [...point.position] as V;
  if (axis === 2 && point.kind === "land") return position;
  const metres = axisDistance(h, dx, dy);
  if (!metres) return position;
  let value = position[axis] + metres;

  const low = axis === 2 ? (point.kind === "container" ? 0 : 0.4) : -MAP_HALF,
    high = axis === 2 ? 60 : MAP_HALF;
  if (!Number.isFinite(value)) return position;
  // Free waypoint motion stops on the boundary. Grid moves and the
  // container gizmo reject an out-of-range displacement atomically.
  if (value < low || value > high) {
    if (snap || point.kind === "container") return position;
    value = Math.max(low, Math.min(high, value));
  }
  if (snap) value = Math.sign(value) * 2 * Math.round(Math.abs(value) / 2);
  if (value >= low && value <= high) position[axis] = +value.toFixed(2);
  return position;
}
