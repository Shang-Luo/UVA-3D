import * as T from "three";
import { aircraft } from "./models";
import type { Clearance } from "./route-check";
import type { Scene } from "./types";

// Shared geometry for the entire formation. The cylinders are independent
// of the navigation transmitter radius, which can be smaller than one rotor.
export class DronePreview extends T.Group {
  private skin = new T.MeshBasicMaterial({
    color: 0x46ffd1,
    transparent: true,
    opacity: 0.13,
    depthWrite: false,
    side: T.DoubleSide,
  });
  private rim = new T.MeshBasicMaterial({
    transparent: true,
    opacity: 0.95,
    depthWrite: false,
    side: T.DoubleSide,
  });
  private band = new T.CylinderGeometry(1, 1, 1, 48, 1, true);
  private arc = new T.RingGeometry(0.96, 1, 64);
  private craft = aircraft();
  constructor() {
    super();
    this.visible = false;
    this.craft.traverse((child) => {
      if (!(child instanceof T.Mesh)) return;
      child.material.transparent = true;
      child.material.opacity *= 0.78;
      child.material.depthWrite = false;
      child.castShadow = false;
      child.receiveShadow = false;
    });
  }
  private createGhost() {
    const ghost = new T.Group();
    const tube = new T.Mesh(this.band, this.skin);
    const a = new T.Mesh(this.arc, this.rim);
    a.rotation.x = -Math.PI / 2;
    ghost.add(this.craft.clone(), tube, a, a.clone());
    this.add(ghost);
    return ghost;
  }
  updateRange(check: Clearance | undefined, drones: Scene["drones"]) {
    this.visible = !!check?.centers.length;
    if (!check) return;
    this.rim.color.set(
      !check.valid ? 0xff6867 : check.limited ? 0xffbc54 : 0x50ffcc,
    );
    this.skin.color.copy(this.rim.color);
    while (this.children.length < check.centers.length) this.createGhost();
    this.children.forEach((g, i) => {
      g.visible = i < check.centers.length;
      if (!g.visible) return;
      const [x, y, z] = check.centers[i];
      g.position.set(x, z, -y);
      const [body, tube, low, high] = g.children;
      body.rotation.y = drones[i].yaw;
      const bottom = Math.max(-z + 0.012, -check.halfHeight);
      const top = (check.approach ?? z) + check.halfHeight - z;
      tube.scale.set(check.radius, top - bottom, check.radius);
      tube.position.y = (top + bottom) / 2;
      low.position.y = bottom;
      high.position.y = top;
      low.scale.setScalar(check.radius);
      high.scale.setScalar(check.radius);
    });
  }
}
