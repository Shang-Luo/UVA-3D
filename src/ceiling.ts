import * as T from "three";
import { Line2 } from "three/examples/jsm/lines/Line2.js";
import { LineGeometry } from "three/examples/jsm/lines/LineGeometry.js";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import { MAP_HALF, type FlightCeiling, type V } from "./types.ts";
import { projectAxes } from "./waypoint-drag.ts";

// The airspace overlay is independent of the terrain, collision and snap meshes.
const red = 0xff414e;
const overlay = { transparent: true, depthWrite: false, fog: false };

function border(width: number) {
  const line = new Line2(
    new LineGeometry().setPositions([
      -1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1, -1, 0, -1,
    ]),
    new LineMaterial({ ...overlay, color: red, linewidth: width }),
  );
  line.renderOrder = 4;
  return line;
}

function grid(spacing: number, h = MAP_HALF) {
  const vertices = [];
  for (let i = -h + spacing; i < h; i += spacing) {
    vertices.push(-h, 0, i, h, 0, i, i, 0, -h, i, 0, h);
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
  const lines = new T.LineSegments(
    geometry,
    new T.LineDashedMaterial({
      ...overlay,
      color: red,
      dashSize: spacing * 0.12,
      gapSize: spacing * 0.08,
    }),
  );
  lines.computeLineDistances();
  lines.renderOrder = 3;
  return lines;
}

export class CeilingLayer extends T.Group {
  surface = new T.Mesh(
    new T.PlaneGeometry(2 * MAP_HALF, 2 * MAP_HALF),
    new T.MeshBasicMaterial({
      ...overlay,
      color: 0xff5260,
      side: T.DoubleSide,
      forceSinglePass: true,
    }),
  );
  private fine = grid(2, 6);
  private coarse = grid(20);
  private grip = border(2);
  private tint = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.MeshBasicMaterial({
      ...overlay,
      color: 0xff5260,
      opacity: 0.1,
      side: T.DoubleSide,
      forceSinglePass: true,
    }),
  );

  constructor() {
    super();
    const outline = border(3);
    outline.scale.setScalar(MAP_HALF);
    this.tint.rotation.x = this.surface.rotation.x = -Math.PI / 2;
    this.tint.renderOrder = this.surface.renderOrder = 2;
    this.visible = false;
    this.add(
      this.surface,
      outline,
      this.fine,
      this.coarse,
      this.grip,
      this.tint,
    );
  }

  update(
    limit: FlightCeiling,
    target: T.Vector3,
    distance: number,
    editing: boolean,
    mapping: boolean,
    layerVisible = true,
  ) {
    this.visible = limit.enabled && layerVisible && !mapping;
    if (!this.visible) return;
    this.position.y = limit.height;
    const local = editing && distance < 300;
    this.surface.material.opacity = editing && !local ? 0.105 : 0.04;
    this.coarse.visible = !local;
    this.coarse.material.opacity = editing ? 0.62 : 0.2;
    // Keep the dashed adjustment frame local in close views, where full-map
    // lines would converge at the horizon. The full limit always spans 400 m.
    this.grip.visible = this.tint.visible = this.fine.visible = local;
    if (!local) return;
    const { anchor, half } = gripPosition(target, distance, limit.height);
    this.grip.position.set(anchor[0], 0, -anchor[1]);
    this.grip.scale.setScalar(half);
    this.fine.position.copy(this.grip.position);
    this.fine.scale.setScalar(half / 6);
    this.fine.material.opacity = 0.85;
    this.tint.position.copy(this.grip.position);
    this.tint.scale.setScalar(half);
  }
}

function gripPosition(target: T.Vector3, distance: number, height: number) {
  const half = distance < 300 ? distance * 0.29 : 0;
  const edge = MAP_HALF - half;
  const anchor: V = [
    T.MathUtils.clamp(target.x, -edge, edge),
    T.MathUtils.clamp(-target.z, -edge, edge),
    height,
  ];
  return { anchor, half };
}

export function projectCeiling(
  camera: T.PerspectiveCamera,
  target: T.Vector3,
  height: number,
  w: number,
  h: number,
) {
  const distance = camera.position.distanceTo(target);
  const { anchor } = gripPosition(target, distance, height);
  const view =
    projectAxes(camera, anchor, w, h) ??
    projectAxes(camera, [target.x, -target.z, target.y], w, h);
  if (!view) return null;
  // The Z control must remain reachable below the HUD even in an end-on
  // view or mid-drag when the plane is outside the camera frustum.
  const z = view.handles[2];
  z.segment = "full";
  const y = T.MathUtils.clamp(
    view.y,
    Math.min(245, h * 0.65),
    Math.max(h * 0.7, h - 118),
  );
  if (y !== view.y || Math.abs(Math.sin(z.angle)) < 0.85) {
    view.y = y;
    z.angle = -Math.PI / 2;
    z.depthRate = 0;
    z.scale = (h * camera.projectionMatrix.elements[5]) / (2 * distance);
  }
  view.x = T.MathUtils.clamp(view.x, 55, w - 55);
  return view;
}
