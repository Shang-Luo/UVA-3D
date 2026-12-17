import * as T from "three";
import type { V } from "./types";

// Coordinates on the wire and in PLY are ENU, relative to launch. Only the
// renderer applies the launch transform and Three's Y-up convention.
export class PointMap {
  private positions = new T.BufferAttribute(
    new Float32Array(40000 * 3),
    3,
  ).setUsage(T.DynamicDrawUsage);
  private colors = new T.BufferAttribute(
    new Float32Array(40000 * 3),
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
  constructor() {
    this.mesh.frustumCulled = false;
    this.reset([0, 0, 0]);
  }
  reset([x, y, z]: V) {
    this.points = [];
    this.mesh.position.set(x, z, -y);
    this.geometry.setDrawRange(0, 0);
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
      if (h < 0.04) color.set(0x335277);
      else color.setHSL(0.53 - 0.47 * Math.min(1, h / 4), 0.94, 0.55);
      this.colors.setXYZ(i, color.r, color.g, color.b);
    }
    this.geometry.setDrawRange(0, this.points.length);
    this.positions.needsUpdate = this.colors.needsUpdate = true;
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
