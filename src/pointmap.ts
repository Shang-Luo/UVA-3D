import * as T from "three";
import type { V } from "./types";

const capacity = 40000;
const voxel = ([x, y, z]: V) =>
  [x, y, z].map((v) => Math.round(v / 0.15)).join(",");

// PLY and stored hits are launch-relative ENU. Only the renderer applies
// the launch transform and Three's Y-up convention.
export class PointMap {
  private positions = new T.BufferAttribute(
    new Float32Array(capacity * 3),
    3,
  ).setUsage(T.DynamicDrawUsage);
  private colors = new T.BufferAttribute(
    new Float32Array(capacity * 3),
    3,
  ).setUsage(T.DynamicDrawUsage);
  private geometry = new T.BufferGeometry()
    .setAttribute("position", this.positions)
    .setAttribute("color", this.colors);
  mesh = new T.Points(
    this.geometry,
    new T.PointsMaterial({
      size: 2.4,
      sizeAttenuation: false,
      vertexColors: true,
      fog: false,
    }),
  );
  private points: V[] = [];
  private occupied = new Set<string>();
  get count() {
    return this.points.length;
  }
  constructor() {
    this.mesh.frustumCulled = false;
    this.reset([0, 0, 0]);
  }
  reset([x, y, z]: V) {
    this.points = [];
    this.occupied.clear();
    this.mesh.position.set(x, z, -y);
    this.geometry.setDrawRange(0, 0);
  }
  // Custom controllers do not have a Navigator publishing map deltas.
  // Compact only the spectator's history, never its single-scan view.
  integrate(hits: V[]) {
    const fresh = hits.filter((point) => {
      const key = voxel(point);
      if (this.occupied.has(key)) return false;
      this.occupied.add(key);
      return true;
    });
    const trim = this.occupied.size > capacity;
    this.append(fresh, trim ? 35000 : this.occupied.size);
    if (trim) this.occupied = new Set(this.points.map(voxel));
  }
  append(batch: V[], count: number) {
    if (!batch.length) return;
    const remove = this.points.length + batch.length - count;
    let offset = this.points.length;
    this.points.push(...batch);
    if (remove > 0) {
      this.points.splice(0, remove);
      offset = 0;
    }
    const color = new T.Color();
    for (let i = offset; i < this.points.length; i++) {
      const [x, y, z] = this.points[i];
      this.positions.setXYZ(i, x, z, -y);
      const h = z + this.mesh.position.y;
      if (h < 0.04) color.set(0x477eaf);
      else color.setHSL(0.53 - 0.47 * Math.min(1, h / 4), 0.94, 0.55);
      this.colors.setXYZ(i, color.r, color.g, color.b);
    }
    this.geometry.setDrawRange(0, this.points.length);
    // Include appends since the last draw, including scans acquired while
    // the cloud was hidden, without uploading both 40k buffers per scan.
    for (const attribute of [this.positions, this.colors]) {
      const start = Math.min(
        offset * 3,
        attribute.updateRanges[0]?.start ?? Infinity,
      );
      attribute.clearUpdateRanges();
      attribute.addUpdateRange(start, this.points.length * 3 - start);
      attribute.needsUpdate = true;
    }
  }
  ply() {
    return [
      "ply",
      "format ascii 1.0",
      "comment ENU metres relative to launch",
      "element vertex " + this.points.length,
      "property float x",
      "property float y",
      "property float z",
      "end_header",
      ...this.points.map((p) => p.map((v) => v.toFixed(4)).join(" ")),
      "",
    ].join("\n");
  }
}

// A scan is tied to the sensor pose at acquisition, even if the aircraft
// has since moved or the operator paused before opening the point view.
export function launchHits(
  { origin, points }: { origin: V; points: V[] },
  start: V,
): V[] {
  const [dx, dy, dz] = origin.map((value, i) => value - start[i]);
  return points.map(([x, y, z]) => [x + dx, y + dy, z + dz]);
}
