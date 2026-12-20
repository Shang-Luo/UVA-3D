import { Box3, Vector3 } from "three";
import { Line2 } from "three/examples/jsm/lines/Line2.js";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import { LineGeometry } from "three/examples/jsm/lines/LineGeometry.js";
import { World, xyz } from "../../src/world";
import { waypoint, type V, type View, type Scene } from "../../src/types";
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
  private paths: Line2[] = [];
  private unbind: () => void;
  constructor(
    host: HTMLElement,
    private scene: Scene,
    private name: string,
    private flight: Flight | undefined,
    setView: (v: View) => void,
  ) {
    const w = (this.world = new World(host));
    w.pacer.setLimit({ enabled: true, value: 45 });
    w.cameraMode = setView;
    this.unbind = w.keys.bind();
    w.setScene(scene);
    w.setLayer("paths", true);
    w.setLayer("trails", false);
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
        this.paths.push(obj);
      }
    });
    this.seek(0);
    this.camera("orbit");
  }
  setCloud(mode: CloudMode) {
    if (!this.flight) return;
    const w = this.world;
    this.mode = mode;
    if (mode !== "scene") w.selected = 0;
    w.setPointView(mode !== "scene");
    if (w.mapView) {
      if (!this.scan) {
        this.scan = new RecordedCloud(this.flight, w.renderer.getPixelRatio());
        w.scene.add(this.scan);
      }
    }
    w.vehicles.forEach((v, i) => (v.visible = !w.mapView || i === 0));
    w.setLayer("shadows", !w.mapView);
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
    this.scan?.show(k, this.mode);
    this.paths.forEach((path, i) => {
      path.geometry.instanceCount = k;
      path.visible = k > 0 && (!w.mapView || i < 2);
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
    const w = this.world,
      scene = this.scene;
    w.changeView(view);
    if (view === "follow" || w.mapView) return;
    const points = [
      xyz(scene.drones[0].start),
      ...scene.waypoints.map((p) => xyz(waypoint(p).position)),
    ];
    const bounds = new Box3().setFromPoints(points);
    const center = bounds.getCenter(new Vector3());
    const span = Math.max(
      bounds.max.x - bounds.min.x,
      bounds.max.z - bounds.min.z,
      6,
    );
    const focus =
      this.name === "challenge" ? new Vector3(0, 2, 36) : center.clone();
    focus.y = Math.max(focus.y * 0.78, 1.5);
    let eye = new Vector3(0.3, 0.7, 1);
    let dist = span * 1.45;
    if (view === "top") {
      focus.copy(center);
      eye.set(0, 1, 0.0001);
      dist = span * 1.75;
    } else if (this.name === "challenge") {
      eye.set(0.7, 0.96, 1);
      dist = 26;
    } else if (scene.terrain === "canyon" || scene.terrain === "yard") {
      eye.set(0.55, 0.48, 1);
      dist = 15.2;
    } else if (scene.terrain === "vertical") {
      eye.set(1, 0.5, 0.3);
      dist = 18;
    } else if (scene.terrain === "grid" && scene.waypoints.length === 1) {
      // Oblique view perpendicular to travel so the obstacle doesn't mask the aircraft.
      eye.copy(points[1]).sub(points[0]);
      eye.y = 0;
      if (eye.length() < 0.01) eye.set(0, 0, 1);
      eye.normalize().applyAxisAngle(new Vector3(0, 1, 0), Math.PI * 0.57);
      eye.y = 0.77;
      // The flight axis can be diagonal in world coordinates. Fit its true
      // length and leave the side handles clear, including in the detail view.
      dist = Math.max(span, points[0].distanceTo(points[1])) * 1.53;
    }
    w.orbit.target.copy(focus);
    w.camera.position.copy(focus).add(eye.setLength(Math.max(10, dist)));
    w.orbit.update();
    w.dirty = true;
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
