import { Mesh } from "three";
import { Line2 } from "three/examples/jsm/lines/Line2.js";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import { LineGeometry } from "three/examples/jsm/lines/LineGeometry.js";
import { World, xyz } from "../../src/world";
import {
  layerKeys,
  wallLayer,
  waypoint,
  type LayerSettings,
  type V,
  type View,
  type Scene,
} from "../../src/types";
import { type Flight, locate } from "./data";
import { RecordedCloud, type CloudMode } from "./cloud";

const mix = (a: V, b: V, r: number) => a.map((x, i) => x + (b[i] - x) * r) as V;

// Use the checked-out AeroSwarm renderer, camera controls and physical dimensions.
// Only the spectator reads poses. Scrubbing never calls or updates the GRU.
export class Replay {
  private world: World;
  private mode: CloudMode = "scene";
  private scan?: RecordedCloud;
  private time = 0;
  private trails: Line2[] = [];
  private unbind: () => void;
  constructor(
    host: HTMLElement,
    private scene: Scene,
    private flight: Flight | undefined,
    setView: (v: View) => void,
  ) {
    const w = (this.world = new World(host));
    w.pacer.setLimit({ enabled: true, value: 45 });
    w.cameraMode = setView;
    this.unbind = w.keys.bind();
    w.captureLiveTrail = false;
    w.setScene(scene);
    // Spectator-only cutaway. The perimeter remains solid for physics and LiDAR.
    scene.obstacles.forEach((o, i) => {
      if (wallLayer(o) !== "virtualWalls") return;
      w.objects[i].traverse((child) => {
        if (!(child instanceof Mesh)) return;
        child.material.transparent = true;
        child.material.depthWrite = false;
        child.material.opacity = 0.21;
        child.castShadow = false;
      });
    });
    w.setLayer("paths", true);
    w.select = (index) => {
      w.selected = this.mode === "scene" ? index : 0;
      w.dirty = true;
    };
    if (!flight) {
      // Draw the initial poses only. No controller or physics step is needed.
      w.update({
        drones: scene.drones.map((d) => ({
          id: d.id,
          position: d.start,
          velocity: [0, 0, 0],
          rpy: [0, 0, d.yaw],
          battery: d.battery,
        })),
        time: 0,
        tick: 0,
        physicsHz: 200,
        controlTicks: 20,
        target: 0,
        plan: [],
        contact: null,
        finished: false,
        blocked: false,
        needControl: false,
        vision: null,
      });
      this.camera("orbit");
      return;
    }
    const frames = flight.frames;
    flight.scene.drones.forEach((_, i) => {
      const points = frames.flatMap((f) => xyz(f.pos[i]).toArray());
      const line = new LineGeometry().setPositions(points);
      for (const [width, color, opacity] of [
        [5, 0x103438, 0.52],
        [2.8, i === 0 ? 0x22ffcf : 0x91caff, 1],
      ]) {
        const obj = new Line2(
          line,
          new LineMaterial({
            color,
            linewidth: width,
            transparent: true,
            opacity,
            depthWrite: false,
          }),
        );
        obj.frustumCulled = false;
        obj.renderOrder = width > 3 ? 2 : 3;
        w.scene.add(obj);
        this.trails.push(obj);
      }
    });
    this.seek(0);
    this.camera("orbit");
  }
  setDisplay(layers: LayerSettings, mode: CloudMode) {
    const w = this.world;
    this.mode = this.flight ? mode : "scene";
    const mapping = this.mode !== "scene";
    for (const key of layerKeys) {
      w.setLayer(key, key === "shadows" && mapping ? false : layers[key]);
    }
    if (!this.flight) return;
    if (mapping) w.selected = 0;
    w.setPointView(mapping);
    if ((mapping || layers.cloud) && !this.scan) {
      this.scan = new RecordedCloud(this.flight, w.renderer.getPixelRatio());
      w.scene.add(this.scan);
    }
    w.vehicles.forEach((v, i) => (v.visible = !mapping || i === 0));
    this.seek(this.time);
  }
  seek(t: number) {
    if (!this.flight) return;
    this.time = t;
    const w = this.world,
      frames = this.flight.frames;
    const k = locate(frames, t),
      f = frames[k],
      n = frames[k + 1] ?? f;
    const r = f.t === n.t ? 0 : (t - f.t) / (n.t - f.t);
    this.scan?.show(k, this.mode, w.layers.cloud);
    this.trails.forEach((path, i) => {
      path.geometry.instanceCount = k;
      path.visible = w.layers.trails && k > 0 && (!w.mapView || i < 2);
    });
    const drones = f.pos.map((p, i) => ({
      id: this.scene.drones[i].id,
      position: mix(p, n.pos[i], r),
      velocity: mix(f.vel[i], n.vel[i], r),
      rpy: mix(f.rpy[i], n.rpy[i], r),
      battery: 100,
    }));
    const goal = waypoint(this.flight.scene.waypoints[f.target]);
    const relative = goal.position.map(
      (x, i) => x - drones[0].position[i],
    ) as V;
    w.update({
      drones,
      beacon: w.mapView
        ? {
            relative,
            kind: goal.kind,
            radius: goal.radius,
            phase: "navigate",
            count: 0,
            points: [],
          }
        : undefined,
      time: t,
      physicsHz: 200,
      controlTicks: 20,
      tick: Math.round(t * 200),
      target: f.target,
      plan: [],
      contact: null,
      finished: this.flight.stats.success && k === frames.length - 1,
      blocked: false,
      needControl: false,
      vision: null,
    });
  }
  camera(view: View) {
    this.world.changeView(view);
  }
  zoom(factor: number) {
    this.world.zoom(factor);
  }
  dispose() {
    this.unbind();
    this.world.dispose();
    this.world.renderer.forceContextLoss();
  }
}
