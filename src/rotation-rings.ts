import * as T from "three";
import { ringFrames } from "./container.ts";
import type { Obstacle } from "./types.ts";

// Draw in a second depth buffer pass. The translucent selection cannot hide
// the handles, but every ring can occlude either of the other two per pixel.
export class RotationRings {
  readonly scene = new T.Scene();
  private fog = new T.Fog(0x18283b, 1, 2);
  private rings = [0xff645e, 0x63ef83, 0x51acff].map((color) => {
    const group = new T.Group();
    this.scene.add(group);
    const stroke = new T.Mesh(
      new T.TorusGeometry(1, 0.05, 10, 120),
      new T.MeshBasicMaterial({ color }),
    );
    const outline = new T.Mesh(
      new T.TorusGeometry(1, 0.05, 10, 120),
      new T.MeshBasicMaterial({ color: 0x0d1928, side: T.BackSide }),
    );
    group.add(stroke, outline);
    return { group, stroke, outline };
  });
  object?: Obstacle;
  highlight = -1;

  // Use the same tube surfaces and camera as the depth pass. In particular,
  // projecting an entire circle to a single SVG layer loses its depth.
  pick(camera: T.PerspectiveCamera, x: number, y: number) {
    const ray = new T.Raycaster();
    ray.setFromCamera(new T.Vector2(x, y), camera);
    const strokes = this.rings.map((r) => r.stroke);
    const hit = ray.intersectObjects(strokes, false)[0];
    return hit
      ? strokes.findIndex((stroke) => stroke === hit.object)
      : undefined;
  }

  render(
    renderer: T.WebGLRenderer,
    camera: T.PerspectiveCamera,
    height: number,
  ) {
    if (!this.object) return;
    const frames = ringFrames(this.object);
    const depth = -frames[0].origin
      .clone()
      .applyMatrix4(camera.matrixWorldInverse).z;
    if (depth <= camera.near || !height) return;
    const extent = frames[1].radius;
    this.fog.near = depth - 0.2 * extent;
    this.fog.far = depth + 2 * extent;
    this.scene.fog = this.fog;
    const metresPerPx =
      (2 * depth) / (height * camera.projectionMatrix.elements[5]);
    frames.forEach(({ origin, orientation, radius }, i) => {
      const { group, stroke, outline } = this.rings[i];
      group.position.copy(origin);
      group.setRotationFromMatrix(orientation);
      group.scale.setScalar(radius);
      const hot = i === this.highlight;
      outline.material.color.set(hot ? 0xffffff : 0x0d1928);
      resizeTube(
        stroke.geometry,
        Math.min(0.15, ((hot ? 2.25 : 1.7) * metresPerPx) / radius),
      );
      resizeTube(
        outline.geometry,
        Math.min(0.2, ((hot ? 3.4 : 2.8) * metresPerPx) / radius),
      );
    });
    const auto = renderer.autoClear;
    renderer.autoClear = false;
    try {
      renderer.clearDepth();
      renderer.render(this.scene, camera);
    } finally {
      renderer.autoClear = auto;
    }
  }
}

// Change tube width without rebuilding the torus buffers during zoom.
function resizeTube(geo: T.TorusGeometry, width: number) {
  const delta = width - (geo.userData.width ?? 0.05);
  if (Math.abs(delta) < 1e-6) return;
  const { position, normal } = geo.attributes;
  for (let i = 0; i < position.count; i++) {
    position.setXYZ(
      i,
      position.getX(i) + delta * normal.getX(i),
      position.getY(i) + delta * normal.getY(i),
      position.getZ(i) + delta * normal.getZ(i),
    );
  }
  geo.userData.width = width;
  position.needsUpdate = true;
  geo.boundingSphere = null;
}
