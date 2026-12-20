import * as T from "three";
import {
  flipRotation,
  modelTargets,
  newObstacle,
  visiblePlacement,
  translateGroup,
} from "./placement";
import { cuboid, placeObstacle } from "./container";
import { DronePreview } from "./drone-preview";
import { CeilingLayer } from "./ceiling";
import { RotationRings } from "./rotation-rings";
import { launchHits, PointMap } from "./pointmap";
import { CameraKeys } from "./navigation";
import { FramePacer, RateMeter } from "./performance";
import { Line2 } from "three/examples/jsm/lines/Line2.js";
import { LineGeometry } from "three/examples/jsm/lines/LineGeometry.js";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { aircraft, ground, desert, obstacle } from "./models";
import {
  MAP_HALF,
  defaultCeiling,
  defaultLayers,
  wallLayer,
  type Kind,
  waypoint,
  airframe as spec,
  type Scene,
  type Frame,
  type Mode,
  type View,
  type V,
  type Layer,
} from "./types";
export const xyz = ([x, y, z]: V) => new T.Vector3(x, z, -y);
const UP = new T.Vector3(0, 1, 0);
const OVERVIEW_HEIGHT = (MAP_HALF * 1.32) / Math.tan(T.MathUtils.degToRad(24));
function clear(obj: T.Object3D) {
  const textures = new Set<T.Texture>();
  obj.traverse((item: any) => {
    item.geometry?.dispose();
    if (item.material?.map) textures.add(item.material.map);
    item.material?.dispose();
  });
  textures.forEach((t) => t.dispose());
  obj.clear();
}
function line(
  pts: T.Vector3[],
  color: number,
  dashed = false,
  depthTest = true,
) {
  const l = new T.Line(
    new T.BufferGeometry().setFromPoints(pts),
    dashed
      ? new T.LineDashedMaterial({
          color,
          dashSize: 0.16,
          gapSize: 0.12,
          depthTest,
        })
      : new T.LineBasicMaterial({ color, depthTest }),
  );
  if (dashed) l.computeLineDistances();
  return l;
}
function updateLine(line: T.Line, points: T.Vector3[]) {
  const { position, lineDistance } = line.geometry.attributes;
  let distance = 0;
  points.forEach((p, i) => {
    if (i) distance += points[i - 1].distanceTo(p);
    position.setXYZ(i, p.x, p.y, p.z);
    lineDistance.setX(i, distance);
  });
  position.needsUpdate = lineDistance.needsUpdate = true;
  line.geometry.computeBoundingSphere();
}
function ring(
  radius: number,
  thickness: number,
  y: number,
  color: number,
  opacity = 1,
  arc = Math.PI * 2,
  theta = 0,
) {
  const o = new T.Mesh(
    new T.RingGeometry(radius - thickness, radius, 96, 1, theta, arc),
    new T.MeshBasicMaterial({
      color,
      opacity,
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
    }),
  );
  o.rotation.x = -Math.PI / 2;
  o.position.y = y;
  return o;
}
function marker() {
  const g = new T.Group();
  g.add(ring(1.53, 0.045, 0, 0x23ffce), ring(1.48, 1.48, 0, 0x00eeb2, 0.11));
  for (let i = 0; i < 4; i++)
    g.add(ring(1.64, 0.083, 0, 0x04ffc2, 1, 0.46, (i * Math.PI) / 2 - 0.23));
  return g;
}
function light(scene: T.Scene) {
  scene.add(new T.HemisphereLight(0xfff6f0, 0xffdaba, 1.68));
  const sun = new T.DirectionalLight(0xfff4e1, 2.06);
  sun.position.set(-19, 32, 11);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1536, 1536);
  Object.assign(sun.shadow.camera, {
    top: 29,
    bottom: -28,
    left: -29,
    right: 29,
    near: 0.5,
    far: 94,
  });
  sun.shadow.bias = -0.00032;
  sun.shadow.normalBias = 0.019;
  scene.add(sun, sun.target);
  return sun;
}
export class World {
  scene = new T.Scene();
  renderer = new T.WebGLRenderer({
    antialias: true,
    preserveDrawingBuffer: true,
  });
  camera = new T.PerspectiveCamera(48, 1, 0.1, 2200);
  orbit: OrbitControls;
  readonly keys: CameraKeys;
  sun = light(this.scene);
  root = new T.Group();
  tagLayer = document.createElement("div");
  marker = marker();
  drop = new T.Group();
  objects: T.Group[] = [];
  vehicles: T.Group[] = [];
  tags: HTMLElement[] = [];
  routeTags: HTMLElement[] = [];
  private routePoints: Scene["waypoints"] = [];
  private routeMarkers: {
    stem: T.Line;
    circle: T.Mesh<T.RingGeometry, T.MeshBasicMaterial>;
    fill: T.Mesh;
  }[] = [];
  private routePath?: T.Line;
  formationPreview = new DronePreview();
  rotationRings = new RotationRings();
  private ceilingLayer = new CeilingLayer();
  ceiling = defaultCeiling;
  selectCeiling?: () => void;
  projectSelection?: () => void;
  axisDragging = false;
  route = new T.Group();
  planned = new T.Group();
  private planKey = "";
  corners = new T.Group();
  trails: T.Vector3[][] = [];
  trailObjects = new T.Group();
  private sceneView?: View;
  get mapView() {
    return this.sceneView !== undefined;
  }
  singleScan = false;
  private scanId = "";
  private latest = new PointMap();
  private history = new PointMap();
  get pointMap() {
    return this.mapView && this.singleScan ? this.latest : this.history;
  }
  private beaconRing = ring(1, 0.07, 0, 0xffc13e);
  private night = new T.Color(0x071422);
  clock = 0;
  view: View = "orbit";
  mode: Mode = "sim";
  layers = { ...defaultLayers };
  // Replays supply their own time-indexed geometry, including on rewind.
  captureLiveTrail = true;
  cfg!: Scene;
  frame?: Frame;
  selected = 0;
  focusObstacle = -1;
  outside = () => {};
  largeGrid = new T.GridHelper(MAP_HALF * 2, 8, 0x344650, 0x516674);
  boundary = line(
    [
      new T.Vector3(-MAP_HALF, 0.05, -MAP_HALF),
      new T.Vector3(MAP_HALF, 0.05, -MAP_HALF),
      new T.Vector3(MAP_HALF, 0.05, MAP_HALF),
      new T.Vector3(-MAP_HALF, 0.05, MAP_HALF),
      new T.Vector3(-MAP_HALF, 0.05, -MAP_HALF),
    ],
    0x116351,
  );
  scaleNote = document.createElement("span");
  cameraMode = (v: View) => {};
  select = (i: number) => {};
  edit = (index: number, coords?: number[], additive?: boolean) => {};
  readonly pacer = new FramePacer();
  readonly meter = new RateMeter();
  private trailsChanged = false;
  down = [0, 0];
  observer: ResizeObserver;
  raf = 0;
  dirty = true;
  plane?: T.Mesh;
  private preview = new T.Group();
  private snapBalls = new T.InstancedMesh(
    new T.SphereGeometry(1, 12, 8),
    new T.MeshBasicMaterial({
      color: 0xffffff,
      depthTest: false,
      depthWrite: false,
      fog: false,
      transparent: true,
    }),
    100 * (8 + 6) + 121,
  );
  private placing: Scene["obstacles"][number] | null = null;
  private groundSnap = false;
  private targets = modelTargets([]);
  private guides = new T.Group();
  private solids: T.Mesh[] = [];
  private snapSurfaces: T.Group[] = [];
  private selection: number[] = [];
  dragSnap = { grid: false, models: false };
  cancelObjectDrag?: () => void;
  moveObstacles = (obstacles: Scene["obstacles"]) => {};
  private cursor?: T.Vector2;
  private placementNote = document.createElement("div");

  constructor(public host: HTMLElement) {
    const renderer = this.renderer;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    host.append(renderer.domElement, this.tagLayer);
    this.tagLayer.className = "tags";
    this.scaleNote.className = "mapScale hud";
    this.scaleNote.hidden = true;
    host.append(this.scaleNote);
    this.largeGrid.position.y = 0.022;
    this.largeGrid.material.transparent = true;
    this.largeGrid.material.depthWrite = false;
    this.largeGrid.material.opacity = 0.3;
    this.largeGrid.material.fog = false;
    this.boundary.renderOrder = 3;
    this.scene.add(this.largeGrid, this.boundary);
    this.snapBalls.frustumCulled = false;
    this.snapBalls.renderOrder = 100;
    this.snapBalls.count = 0;
    this.scene.add(this.preview, this.snapBalls, this.guides);
    this.placementNote.className = "placementNote hud";
    this.placementNote.hidden = true;
    host.append(this.placementNote);
    const canvas = renderer.domElement;
    canvas.addEventListener("pointermove", (e) => {
      if (!this.placing) return;
      const b = canvas.getBoundingClientRect();
      this.cursor = new T.Vector2(
        (2 * (e.clientX - b.left)) / b.width - 1,
        1 - (2 * (e.clientY - b.top)) / b.height,
      );
      this.dirty = true;
    });
    canvas.addEventListener("pointerleave", () => {
      this.cursor = undefined;
      if (this.placing) {
        this.hidePlacement();
        this.dirty = true;
      }
    });
    // Leave native right-click gestures alone, including the context menu
    // that OrbitControls normally cancels. Suppress middle-button autoscroll.
    canvas.addEventListener("contextmenu", (e) => e.stopImmediatePropagation());
    canvas.addEventListener("pointerdown", (e) => {
      if (e.button === 1) e.preventDefault();
      if (e.button === 2) e.stopImmediatePropagation();
    });
    canvas.addEventListener("auxclick", (e) => {
      if (e.button === 1) e.preventDefault();
    });
    canvas.addEventListener(
      "pointerdown",
      (e) => this.startObjectDrag(e),
      true,
    );
    this.orbit = new OrbitControls(this.camera, canvas);
    this.keys = new CameraKeys(this.camera.position, this.orbit.target, () => {
      if (this.view !== "orbit") {
        this.view = "orbit";
        this.cameraMode("orbit");
      }
      this.dirty = true;
    });
    this.orbit.mouseButtons.MIDDLE = T.MOUSE.PAN;
    this.orbit.mouseButtons.RIGHT = null;
    this.marker.scale.setScalar(spec.modelScale);
    this.drop.scale.x = this.drop.scale.z = spec.modelScale;
    this.orbit.enableDamping = true;
    this.orbit.dampingFactor = 0.12;
    this.orbit.maxPolarAngle = Math.PI * 0.493;
    this.orbit.minDistance = 3;
    this.orbit.maxDistance = MAP_HALF * 3.6;
    this.orbit.screenSpacePanning = false;
    this.orbit.zoomToCursor = true;
    this.orbit.addEventListener("change", () => (this.dirty = true));
    this.orbit.addEventListener("change", () => {
      if (
        this.view === "overview" &&
        (Math.abs(this.orbit.getDistance() - OVERVIEW_HEIGHT) > 0.5 ||
          this.orbit.target.length() > 0.1 ||
          this.orbit.getPolarAngle() > 0.002)
      ) {
        this.view = "orbit";
        this.cameraMode("orbit");
      }
    });
    this.orbit.addEventListener("start", () => {
      if (this.view !== "orbit" && this.view !== "overview") {
        this.view = "orbit";
        this.cameraMode("orbit");
      }
    });
    this.observer = new ResizeObserver(() => {
      this.resize();
      this.dirty = true;
    });
    this.observer.observe(host);
    this.resize();
    this.scene.add(
      this.root,
      this.ceilingLayer,
      this.marker,
      this.drop,
      this.route,
      this.planned,
      this.formationPreview,
      this.corners,
      this.trailObjects,
      this.latest.mesh,
      this.history.mesh,
      this.beaconRing,
    );
    this.drop.add(
      line([new T.Vector3(), new T.Vector3(0, -1, 0)], 0x04c99d, true),
      ring(0.49, 0.055, -1, 0x09eab9),
      ring(0.43, 0.43, -1, 0x01eebe, 0.36),
    );
    this.latest.mesh.material.size = 4;
    this.latest.mesh.renderOrder = 100;
    renderer.domElement.addEventListener(
      "pointerdown",
      (e) => (this.down = [e.clientX, e.clientY]),
    );
    renderer.domElement.addEventListener("pointerup", (e) => {
      if (
        e.button ||
        Math.hypot(e.clientX - this.down[0], e.clientY - this.down[1]) > 4
      )
        return;
      const b = host.getBoundingClientRect(),
        rc = new T.Raycaster();
      rc.setFromCamera(
        new T.Vector2(
          ((e.clientX - b.left) * 2) / b.width - 1,
          1 - ((e.clientY - b.top) * 2) / b.height,
        ),
        this.camera,
      );
      if (this.mode === "map" && this.placing) {
        const point = this.locate(rc);
        if (point) this.edit(-1, point);
        else this.outside();
        return;
      }
      if (this.mode === "route") {
        const hit = rc
          .intersectObjects(this.route.children, false)
          .find((h) => h.object.userData.waypoint !== undefined);
        if (hit) {
          this.edit(hit.object.userData.waypoint);
          return;
        }
      } else {
        const elements = this.mode === "map" ? this.objects : this.vehicles;
        const hit = rc.intersectObjects(
          elements.filter((obj) => obj.visible),
          true,
        )[0];
        if (hit) {
          let obj = hit.object;
          while (obj.parent && obj.parent !== this.root) obj = obj.parent;
          const i = elements.findIndex((v) => v === obj);
          if (i >= 0) {
            if (this.mode === "sim") this.select(i);
            else this.edit(i, undefined, e.ctrlKey || e.metaKey || e.shiftKey);
          }
          return;
        }
      }
      if (this.mode === "sim") return;
      if (
        this.mode === "map" &&
        this.selectCeiling &&
        this.ceilingLayer.visible &&
        rc.intersectObject(this.ceilingLayer.surface, false).length
      ) {
        this.selectCeiling();
        return;
      }
      const p = rc.ray.intersectPlane(new T.Plane(UP, 0), new T.Vector3());
      if (!p || Math.max(Math.abs(p.x), Math.abs(p.z)) > MAP_HALF) {
        this.outside();
        return;
      }
      this.edit(-1, [+p.x.toFixed(1), +(-p.z).toFixed(1)]);
    });
    this.changeView("orbit");
    const draw = (now: number) => {
      this.raf = requestAnimationFrame(draw);
      if (!this.axisDragging) {
        this.keys.update();
        this.orbit.update();
      }
      if (!this.dirty || !this.frame || !this.pacer.allow(now)) return;
      this.dirty = false;
      this.render();
      this.meter.drawn();
    };
    this.raf = requestAnimationFrame(draw);
  }
  private startObjectDrag(e: PointerEvent) {
    if (
      this.mode !== "map" ||
      this.placing ||
      !this.selection.length ||
      this.axisDragging ||
      e.button !== 0 ||
      !e.isPrimary ||
      e.shiftKey ||
      e.ctrlKey ||
      e.metaKey
    )
      return;
    const canvas = this.renderer.domElement;
    const rayAt = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect(),
        rc = new T.Raycaster();
      rc.setFromCamera(
        new T.Vector2(
          ((event.clientX - rect.left) * 2) / rect.width - 1,
          1 - ((event.clientY - rect.top) * 2) / rect.height,
        ),
        this.camera,
      );
      return rc;
    };
    const hit = rayAt(e).intersectObjects(
      this.objects.filter((obj) => obj.visible),
      true,
    )[0];
    if (!hit) return;
    let node = hit.object;
    while (node.parent && node.parent !== this.root) node = node.parent;
    const lead = this.objects.indexOf(node as T.Group);
    const indices = this.selection;
    if (!indices.includes(lead)) return;
    e.stopImmediatePropagation();
    e.preventDefault();
    canvas.setPointerCapture(e.pointerId);
    const cfg = this.cfg,
      o = cfg.obstacles[lead];
    const plane = new T.Plane(UP, -hit.point.y);
    const listeners = new AbortController();
    const opts = { signal: listeners.signal, capture: true };
    const originals = indices.map((i) => this.objects[i].position.clone());
    const materials = new Map<T.Material, number>();
    let moved = false;
    let next: Scene["obstacles"] | undefined;
    this.axisDragging = true;
    this.orbit.enabled = false;
    const move = (p: PointerEvent) => {
      if (p.pointerId !== e.pointerId) return;
      if (!moved) {
        if (Math.hypot(p.clientX - e.clientX, p.clientY - e.clientY) <= 4)
          return;
        moved = true;
        this.host.classList.add("draggingObject");
        for (const i of indices)
          this.objects[i].traverse((child) => {
            if (!(child instanceof T.Mesh)) return;
            const m = child.material;
            materials.set(m, m.opacity);
            m.transparent = true;
            m.opacity = 0.5;
            m.depthWrite = false;
            m.needsUpdate = true;
          });
        this.prepareTargets(
          this.dragSnap.grid || !this.dragSnap.models,
          this.dragSnap.models,
          indices,
        );
      }
      const rc = rayAt(p);
      const position = rc.ray.intersectPlane(plane, new T.Vector3());
      if (!position) return;
      const delta = position.sub(hit.point);
      const proposed: V = [
        +(o.x + delta.x).toFixed(2),
        +(o.y - delta.z).toFixed(2),
        o.z,
      ];
      const dest = this.locate(rc, { proposed, free: p.altKey });
      const valid = dest && translateGroup(cfg.obstacles, indices, lead, dest);
      this.dirty = true;
      if (!valid) {
        this.placementNote.textContent = "超出地图范围 · 保留上次有效位置";
        this.placementNote.hidden = false;
        return;
      }
      next = valid;
      const offset = new T.Vector3(dest[0] - o.x, dest[2] - o.z, o.y - dest[1]);
      indices.forEach((i, k) =>
        this.objects[i].position.copy(originals[k]).add(offset),
      );
      this.corners.position.copy(offset);
    };
    const finish = (cancel: boolean) => {
      listeners.abort();
      this.cancelObjectDrag = undefined;
      this.axisDragging = false;
      this.orbit.enabled = true;
      this.host.classList.remove("draggingObject");
      if (canvas.hasPointerCapture(e.pointerId))
        canvas.releasePointerCapture(e.pointerId);
      this.down = [-1e8, -1e8];
      for (const [m, opacity] of materials) {
        m.opacity = opacity;
        m.transparent = opacity < 1;
        m.depthWrite = !m.transparent;
        m.needsUpdate = true;
      }
      this.hidePlacement();
      this.corners.position.set(0, 0, 0);
      indices.forEach((i, k) => this.objects[i].position.copy(originals[k]));
      this.dirty = true;
      if (cancel) return;
      if (!moved) {
        this.edit(lead);
        return;
      }
      if (next) this.moveObstacles(next);
    };
    const cancel = () => finish(true);
    this.cancelObjectDrag = cancel;
    canvas.addEventListener("pointermove", move, opts);
    canvas.addEventListener(
      "pointerup",
      (p) => {
        if (p.pointerId !== e.pointerId) return;
        p.stopImmediatePropagation();
        move(p);
        finish(false);
      },
      opts,
    );
    canvas.addEventListener("pointercancel", cancel, opts);
    canvas.addEventListener("lostpointercapture", cancel, opts);
    // The wheel hides when a drag begins, blurring its last focused button.
    // A focus change within the document must not cancel pointer capture.
    window.addEventListener("blur", cancel, { signal: listeners.signal });
    window.addEventListener(
      "keydown",
      (key) => {
        if (key.key === "Escape") {
          key.stopImmediatePropagation();
          cancel();
        }
      },
      opts,
    );
  }

  private prepareTargets(
    ground: boolean,
    models: boolean,
    exclude: number[] = [],
  ) {
    this.groundSnap = ground;
    const target = (_: unknown, i: number) =>
      this.objects[i].visible && !exclude.includes(i);
    this.snapSurfaces = models ? this.objects.filter(target) : [];
    this.targets = modelTargets(
      models ? this.cfg.obstacles.filter(target) : [],
    );
    this.solids = [];
    if (models || ground) {
      this.root.traverseVisible((obj) => {
        if (
          !(obj instanceof T.Mesh) ||
          obj === this.plane ||
          !obj.material.visible ||
          !obj.material.depthWrite ||
          (obj.material.transparent && obj.material.opacity < 1)
        )
          return;
        if (!obj.geometry.boundingBox) obj.geometry.computeBoundingBox();
        this.solids.push(obj);
      });
    }
  }
  setPlacement(kind: Kind | null, ground: boolean, models: boolean) {
    this.prepareTargets(!!kind && ground, !!kind && models);
    const draft = kind ? newObstacle(this.cfg.obstacles, kind) : null;
    if (this.placing?.kind !== draft?.kind || this.placing?.id !== draft?.id) {
      this.hidePlacement();
      clear(this.preview);
      this.placing = draft;
      if (draft) {
        const ghost = obstacle(draft);
        ghost.traverse((child) => {
          if (!(child instanceof T.Mesh)) return;
          child.castShadow = child.receiveShadow = false;
          child.material.transparent = true;
          child.material.opacity = 0.48;
          child.material.depthWrite = false;
          child.renderOrder = 10;
        });
        this.preview.add(ghost);
      }
    }
    this.dirty = true;
  }
  flipPlacement(code: string) {
    if (!this.placing) return;
    this.placing.rotation = flipRotation(
      this.placing,
      code,
      this.orbit.getAzimuthalAngle(),
    );
    placeObstacle(this.preview.children[0], this.placing);
    this.dirty = true;
  }
  placementAt([x, y, z = 0]: number[]) {
    return { ...this.placing!, x, y, z };
  }
  private hidePlacement() {
    this.guides.visible = false;
    this.preview.visible = false;
    this.snapBalls.count = 0;
    this.placementNote.hidden = true;
  }
  private locate(
    rc: T.Raycaster,
    drag?: { proposed: V; free: boolean },
  ): V | undefined {
    this.hidePlacement();
    const floor = rc.ray.intersectPlane(new T.Plane(UP, 0), new T.Vector3());
    this.root.updateMatrixWorld();
    const hit = this.targets.anchors.length
      ? rc.intersectObjects(this.snapSurfaces, true)[0]?.point
      : undefined;
    const p = hit ?? floor;
    if (!p || Math.max(Math.abs(p.x), Math.abs(p.z)) > MAP_HALF) return;
    const { clientWidth: width, clientHeight: height } = this.host;
    const { nearby, selected, faces } = visiblePlacement(
      [p.x, -p.z, p.y],
      this.groundSnap,
      this.targets,
      this.camera,
      this.solids,
      width,
      height,
      drag && { free: drag.free, grid: this.dragSnap.grid },
    );
    this.guides.visible = faces.length > 0;
    let count = 0;
    for (const { center, corners } of faces) {
      const a = xyz(center);
      for (const corner of corners) {
        const b = xyz(corner);
        if (count === this.guides.children.length) {
          const guide = new Line2(
            new LineGeometry().setPositions([0, 0, 0, 0, 1, 0]),
            new LineMaterial({
              color: 0x96eaff,
              linewidth: 1.8,
              dashed: true,
              dashSize: 6,
              gapSize: 4,
              transparent: true,
              depthWrite: false,
              fog: false,
            }),
          );
          guide.computeLineDistances();
          guide.renderOrder = 99;
          this.guides.add(guide);
        }
        const guide = this.guides.children[count++] as Line2;
        guide.visible = true;
        const delta = b.clone().sub(a);
        guide.position.copy(a);
        guide.scale.y = delta.length();
        guide.quaternion.setFromUnitVectors(UP, delta.normalize());
        const screen = a
          .clone()
          .project(this.camera)
          .sub(b.clone().project(this.camera));
        const pixels = Math.hypot(screen.x * width, screen.y * height) / 2;
        guide.material.dashScale = Math.max(1, pixels);
      }
    }
    for (; count < this.guides.children.length; count++)
      this.guides.children[count].visible = false;
    if (
      !selected &&
      (!floor || Math.max(Math.abs(floor.x), Math.abs(floor.z)) > MAP_HALF)
    )
      return;
    const result: V = selected ??
      drag?.proposed ?? [+floor!.x.toFixed(2), +(-floor!.z).toFixed(2), 0];
    const matrix = new T.Matrix4();
    const color = new T.Color();
    const markers = [...nearby, ...faces.map((f) => f.center)];
    markers.forEach((candidate, i) => {
      const face = i >= nearby.length;
      const pos = xyz(candidate);
      const size =
        (this.camera.position.distanceTo(pos) *
          (candidate === selected ? 15 : face ? 12 : 9)) /
        (this.host.clientHeight * this.camera.projectionMatrix.elements[5]);
      matrix.makeScale(size, size, size).setPosition(pos);
      this.snapBalls.setMatrixAt(i, matrix);
      this.snapBalls.setColorAt(
        i,
        color.set(
          face ? 0x9eeaff : candidate === selected ? 0x63ecff : 0x187cff,
        ),
      );
    });
    this.snapBalls.count = markers.length;
    this.snapBalls.instanceMatrix.needsUpdate = true;
    if (this.snapBalls.instanceColor)
      this.snapBalls.instanceColor.needsUpdate = true;
    this.preview.visible = !drag;
    this.preview.position.set(result[0], result[2], -result[1]);
    this.placementNote.hidden = false;
    this.placementNote.textContent =
      (faces.some((f) => f.center === selected)
        ? "面中心  "
        : selected
          ? "已吸附  "
          : drag
            ? "移动  "
            : "预览  ") +
      result.map((n, i) => "XYZ"[i] + " " + n.toFixed(2)).join("   ") +
      " m";
    return result;
  }
  resize() {
    const { clientWidth: w, clientHeight: h } = this.host;
    this.camera.aspect = w / h;
    this.camera.fov = T.MathUtils.radToDeg(
      2 *
        Math.atan(
          Math.tan(T.MathUtils.degToRad(24)) *
            Math.max(1, 1 / this.camera.aspect),
        ),
    );
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }
  zoom(amount: number) {
    this.camera.position
      .sub(this.orbit.target)
      .multiplyScalar(amount)
      .add(this.orbit.target);
    this.orbit.update();
    this.dirty = true;
  }
  frameCeiling(height: number) {
    // Reframe only on selection or commit. Moving the camera during a drag
    // would change the relationship between pixels and metres.
    const target = this.orbit.target;
    const delta = height - target.y;
    const distance = this.orbit.getDistance();
    if (delta >= -0.25 * distance && delta <= 0.15 * distance) return;
    const radius = Math.max(distance, height * 1.9);
    const offset = this.camera.position.clone().sub(target).setLength(radius);
    target.y = Math.max(height / 2, height - 0.09 * radius);
    this.camera.position.copy(target).add(offset);
    this.view = "orbit";
    this.cameraMode("orbit");
    this.orbit.update();
    this.dirty = true;
  }
  setPointView(enabled: boolean) {
    if (enabled === this.mapView) return;
    if (enabled) {
      // Large courses can put all real returns outside the camera. Start
      // centered on the aircraft while preserving the operator's orbit angle.
      this.sceneView = this.view;
      this.orbit.saveState();
      const offset = this.camera.position.clone().sub(this.orbit.target);
      offset.clampLength(12, 21);
      this.orbit.target.copy(this.vehicles[this.selected].position);
      this.camera.position.copy(this.orbit.target).add(offset);
      this.view = "follow";
      this.orbit.update();
    } else {
      this.view = this.sceneView!;
      this.sceneView = undefined;
      this.orbit.reset();
    }
    this.cameraMode(this.view);
    this.dirty = true;
  }
  changeView(view: View) {
    this.view = view;
    const target = this.orbit.target;
    target.set(0, 3.7, 0);
    this.camera.position.set(0.1, 9.6, 16.3);
    if (this.cfg?.terrain === "slalom" || this.cfg?.terrain === "beacon") {
      target.set(0, 2, 0);
      this.camera.position.set(0, 33, 12);
    }
    if (this.cfg?.terrain === "vertical") {
      target.set(0, 2.65, 0);
      this.camera.position.set(16, 4.15, 1.45);
    }
    if (this.cfg?.terrain === "challenge") {
      target.set(0, 1.8, 7.5);
      this.camera.position.set(55, 71, 53);
    }
    if (view === "overview") {
      // The short screen axis always spans 48 degrees, including on portrait displays.
      target.set(0, 0, 0);
      this.camera.position.set(0, OVERVIEW_HEIGHT, 0.01);
    }
    if (view === "top") {
      target.set(0, 0, -2);
      this.camera.position.set(
        0,
        this.cfg?.terrain === "challenge" ? 135 : 38,
        -1.995,
      );
    }
    if (view === "front") {
      target.set(0, 4, 0);
      this.camera.position.set(0, 6, 20);
    }
    if (
      this.cfg?.terrain === "grid" &&
      this.cfg.ceiling?.enabled &&
      (view === "orbit" || view === "top")
    ) {
      // Both imported and generated problems can be far from the map origin.
      const points = [
        xyz(this.cfg.drones[0].start),
        ...this.cfg.waypoints.map((p) => xyz(waypoint(p).position)),
      ];
      const area = new T.Box3().setFromPoints(points);
      area.getCenter(target);
      target.y = Math.max(1.5, target.y);
      const length = area.getSize(new T.Vector3()).length();
      const eye = new T.Vector3(0, 1, 0.0001);
      if (view === "orbit") {
        eye.copy(points.at(-1)!).sub(points[0]);
        eye.y = 0;
        if (eye.lengthSq() < 0.01) eye.set(1, 0, 0);
        const cargo = this.cfg.obstacles.some((o) => o.kind === "container");
        // Keep the entrance of a long tunnel in view from the launch side.
        eye
          .normalize()
          .applyAxisAngle(
            new T.Vector3(0, 1, 0),
            (cargo ? -0.84 : -0.72) * Math.PI,
          );
        eye.y = cargo ? 0.42 : 0.8;
      }
      this.camera.position
        .copy(target)
        .add(eye.setLength(Math.max(21, length * 1.3 + 4)));
    }
    if (this.mapView && view !== "overview" && view !== "follow") {
      const offset = this.camera.position.clone().sub(target).setLength(21);
      target.copy(this.vehicles[this.selected].position);
      this.camera.position.copy(target).add(offset);
    }
    if (view === "follow") {
      target.copy(this.vehicles[this.selected]?.position ?? new T.Vector3());
      this.camera.position.copy(target).add(new T.Vector3(1.8, 1.8, 3.6));
    }
    this.orbit.update();
    this.cameraMode(view);
    this.dirty = true;
  }
  setScene(cfg: Scene) {
    this.cancelObjectDrag?.();
    const reuse =
      this.cfg &&
      this.cfg.terrain === cfg.terrain &&
      JSON.stringify(this.cfg.obstacles) === JSON.stringify(cfg.obstacles);
    const changeTerrain = this.cfg?.terrain !== cfg.terrain;
    const enablePlanning =
      this.cfg?.algorithm !== cfg.algorithm && cfg.algorithm === "beacon";
    this.scanId = "";
    this.latest.reset(cfg.drones[0].start);
    this.history.reset(cfg.drones[0].start);
    if (changeTerrain || !cfg.drones[this.selected]?.sensors.lidar.enabled)
      this.setPointView(false);
    this.cfg = cfg;
    this.ceiling = cfg.ceiling ?? defaultCeiling;
    if (changeTerrain) {
      this.layers.paths = cfg.algorithm === "beacon";
      this.changeView("orbit");
    } else if (enablePlanning) {
      this.layers.paths = true;
    }
    const canyon = cfg.terrain === "canyon";
    this.tagLayer.replaceChildren();
    if (reuse) {
      for (const g of this.vehicles) this.root.remove(g);
      if (this.vehicles.length) clear(this.vehicles[0]);
    } else {
      clear(this.root);
      this.scene.background = new T.Color(canyon ? 0x9fd3f2 : 0xcedce3);
      this.scene.fog = new T.FogExp2(
        canyon ? 0xfdebd6 : 0xd9e6ed,
        canyon ? 0.013 : 0.008,
      );
      this.plane = ground(cfg.terrain, this.layers.grid);
      this.root.add(this.plane);
      if (canyon) {
        this.root.add(desert());
        const sky = new T.Mesh(
          new T.SphereGeometry(1200, 32, 16),
          new T.ShaderMaterial({
            side: T.BackSide,
            depthWrite: false,
            vertexShader: `varying vec3 v;
      void main(){v=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
            fragmentShader: `varying vec3 v;
      void main(){
        vec3 d=normalize(v-cameraPosition);
        vec3 col=mix(vec3(0.96,0.89,0.74), vec3(0.24,0.62,0.96),smoothstep(-0.095,0.12,d.y));
        gl_FragColor=vec4(col,1.0);
        #include <colorspace_fragment>
      }`,
          }),
        );
        sky.renderOrder = -100;
        this.root.add(sky);
      }
      this.objects = cfg.obstacles.map(obstacle);
      this.updateWalls();
      for (const obj of this.objects) this.root.add(obj);
    }
    const prototype = aircraft();
    this.vehicles = cfg.drones.map((d) => {
      const g = prototype.clone();
      g.position.copy(xyz(d.start));
      g.rotation.y = d.yaw;
      return g;
    });
    this.tags = cfg.drones.map((d, i) => {
      const el = document.createElement("button");
      el.textContent = d.id;
      el.title = d.id;
      el.dataset.short = d.id.slice(-2);
      el.className = "airTag";
      el.onclick = () => this.select(i);
      this.tagLayer.append(el);
      return el;
    });
    for (const o of this.vehicles) this.root.add(o);
    this.frame = undefined;
    this.routeTags = [];
    this.trails = cfg.drones.map(() => []);
    this.clock = -1;
    clear(this.trailObjects);
    clear(this.route);
    this.routePath = undefined;
    this.routePoints = [];
    this.routeMarkers = cfg.waypoints.map((_, i) => {
      const el = document.createElement("button");
      this.tagLayer.append(el);
      el.className = "routeTag";
      el.onclick = () => this.edit(i);
      this.routeTags.push(el);
      const stem = line([new T.Vector3(), new T.Vector3()], 0xffffff, true);
      const circle = ring(1, 0.12, 0.03, 0xffb436);
      const fill = ring(1, 1, 0.03, 0x33fdd0, 0.2);
      circle.userData.waypoint = fill.userData.waypoint = i;
      this.route.add(stem, circle, fill);
      return { stem, circle, fill };
    });
    if (cfg.waypoints.length && cfg.algorithm !== "beacon") {
      const pts = [
        cfg.drones[0].start,
        ...cfg.waypoints.map((w) => waypoint(w).position),
      ].map(xyz);
      if (cfg.loop) pts.push(pts[1]);
      this.routePath = line(pts, 0xfff6cf, true, false);
      this.route.add(this.routePath);
    }
    this.previewRoute(cfg.waypoints, -1);
    this.selectObjects([]);
    this.dirty = true;
  }
  // During a drag only the route overlay changes. Send the scene to the
  // simulation once on release, without rebuilding meshes on pointermove.
  previewRoute(points: Scene["waypoints"], selected: number) {
    if (points.length !== this.routeMarkers.length) return;
    let moved = false;
    points.forEach((entry, i) => {
      const el = this.routeTags[i];
      el.classList.toggle("selectedPoint", selected === i);
      if (entry === this.routePoints[i]) return;
      moved = true;
      const { position: w, kind, radius } = waypoint(entry);
      const landing = kind === "land";
      el.textContent = (landing ? "↓ " : "") + String(i + 1).padStart(2, "0");
      el.classList.toggle("landing", landing);
      el.title = (landing ? "降落点" : "中途点") + " · 半径 " + radius + " m";
      const { circle, fill, stem } = this.routeMarkers[i];
      circle.position.set(w[0], w[2] + 0.03, -w[1]);
      circle.material.color.setHex(landing ? 0x33fdd0 : 0xffb436);
      circle.scale.setScalar(radius);
      fill.visible = landing;
      fill.position.copy(circle.position);
      fill.scale.setScalar(radius);
      updateLine(stem, [xyz(w), new T.Vector3(w[0], 0.01, -w[1])]);
    });
    if (moved && this.routePath) {
      const pts = [
        xyz(this.cfg.drones[0].start),
        ...points.map((w) => xyz(waypoint(w).position)),
      ];
      if (this.cfg.loop) pts.push(pts[1]);
      updateLine(this.routePath, pts);
    }
    this.routePoints = points;
    this.dirty = true;
  }
  selectObjects(indices: number[]) {
    this.selection = indices;
    const prev = this.focusObstacle;
    if (cuboid(this.cfg.obstacles[prev]) && this.objects[prev]) {
      this.previewCuboid(prev, this.cfg.obstacles[prev], false);
    }
    this.focusObstacle = indices.length === 1 ? indices[0] : -1;
    clear(this.corners);
    for (const i of indices) {
      const o = this.objects[i];
      if (!o) continue;
      if (cuboid(this.cfg.obstacles[i])) {
        const box = new T.BoxGeometry();
        const edges = new T.LineSegments(
          new T.EdgesGeometry(box),
          new T.LineBasicMaterial({
            color: 0x07ffd2,
            depthTest: false,
            transparent: true,
          }),
        );
        box.dispose();
        edges.renderOrder = 15;
        edges.position.copy(o.position);
        edges.rotation.copy(o.rotation);
        edges.scale.copy(o.scale);
        this.corners.add(edges);
      } else {
        const outline = new T.BoxHelper(o, 0x07ffd2);
        outline.material.depthTest = false;
        outline.renderOrder = 15;
        this.corners.add(outline);
      }
    }
    this.dirty = true;
  }
  previewCuboid(
    index: number,
    object: Scene["obstacles"][number],
    ghost: boolean,
  ) {
    const model = this.objects[index];
    if (!model || !cuboid(this.cfg.obstacles[index])) return;
    placeObstacle(model, object);
    model.traverse((child) => {
      if (!(child instanceof T.Mesh)) return;
      const material = child.material;
      if (material.transparent !== ghost) {
        material.transparent = ghost;
        material.depthWrite = !ghost;
        material.opacity = ghost ? 0.23 : 1;
        material.needsUpdate = true;
        child.castShadow = !ghost;
      }
    });
    const edges = this.corners.children[0];
    if (index === this.focusObstacle && edges) {
      edges.position.copy(model.position);
      edges.rotation.copy(model.rotation);
      edges.scale.copy(model.scale);
      if (edges instanceof T.LineSegments)
        edges.material.opacity = ghost ? 0.46 : 1;
    }
    this.dirty = true;
  }
  private updateWalls() {
    this.objects.forEach((obj, i) => {
      const key = wallLayer(this.cfg.obstacles[i]);
      if (key) obj.visible = this.layers[key];
    });
  }
  setLayer(key: Layer, value: boolean) {
    if (this.layers[key] === value) return;
    this.layers[key] = value;
    if (key === "virtualWalls" || key === "viewWalls") this.updateWalls();
    if (key === "grid" && this.plane) {
      this.root.remove(this.plane);
      clear(this.plane);
      this.plane = ground(this.cfg.terrain, value);
      this.root.add(this.plane);
    }
    if (key === "shadows") this.sun.castShadow = value;
    this.dirty = true;
  }
  update(f: Frame) {
    this.frame = f;
    const scan = f.scan;
    if (scan) {
      const { start } = this.cfg.drones.find((d) => d.id === scan.id)!;
      if (this.scanId !== scan.id) {
        this.scanId = scan.id;
        this.history.reset(start);
      }
      const points = launchHits(scan, start);
      this.latest.reset(start);
      this.latest.append(points, points.length);
      if (!f.beacon) this.history.integrate(points);
    }
    if (f.beacon) this.history.append(f.beacon.points, f.beacon.count);
    this.dirty = true;
    const key = JSON.stringify(f.plan);
    if (key !== this.planKey) {
      this.planKey = key;
      clear(this.planned);
      if (f.plan.length > 1) {
        // Draw the exact piecewise linear route at a stable screen width.
        const path = new LineGeometry().setPositions(
          f.plan.flatMap((p) => xyz(p).toArray()),
        );
        this.planned.add(
          new Line2(
            path,
            new LineMaterial({ color: 0x00ffce, linewidth: 2.5 }),
          ),
        );
        for (const p of f.plan.slice(1, -1)) {
          const dot = ring(0.19, 0.085, 0, 0x00ffd0);
          dot.position.copy(xyz(p));
          this.planned.add(dot);
        }
      }
    }
    f.drones.forEach((d, i) => {
      const m = this.vehicles[i];
      if (!m) return;
      m.position.copy(xyz(d.position));
      for (const part of m.children) {
        if (part.name === "rotor")
          part.rotation.y = part.userData.spin * f.time * 23;
      }
      const [a, b, c] = d.rpy;
      m.rotation.set(a, c, -b, "YZX");
    });
    if (
      this.captureLiveTrail &&
      (f.time - this.clock >= 0.08 || f.time < this.clock)
    ) {
      this.trailsChanged = true;
      this.clock = f.time;
      this.trails.forEach((pts, i) => {
        if (!f.time) pts.length = 0;
        pts.push(this.vehicles[i].position.clone());
        if (pts.length > (this.cfg.algorithm === "beacon" ? 1200 : 240))
          pts.shift();
      });
    }
  }
  // Build GPU geometry only for the latest visible frame. Trail samples are
  // still collected in simulation time, independently of the display limit.
  private refreshGeometry() {
    if (this.trailsChanged) {
      clear(this.trailObjects);
      this.trails.forEach((pts, i) => {
        if (pts.length >= 2)
          this.trailObjects.add(
            line(pts, i === this.selected ? 0x10ffc1 : 0xfff5e7),
          );
      });
      this.trailsChanged = false;
    }
  }
  render() {
    const active = this.vehicles[this.selected];
    if (!active) return;
    this.refreshGeometry();
    if (this.view === "follow") {
      this.camera.position.add(active.position.clone().sub(this.orbit.target));
      this.orbit.target.copy(active.position);
      this.orbit.update();
    }
    this.camera.updateMatrixWorld();
    if (this.placing && this.cursor) {
      const ray = new T.Raycaster();
      ray.setFromCamera(this.cursor, this.camera);
      this.locate(ray);
    }
    const distance = this.orbit.getDistance();
    // Recede the haze with the camera so the entire planning area stays legible.
    const canyon = this.cfg.terrain === "canyon";
    const fog = this.scene.fog as T.FogExp2;
    fog.density = Math.min(canyon ? 0.009 : 0.006, 0.31 / distance);
    this.largeGrid.visible = distance > 100 && this.layers.grid;
    this.scaleNote.hidden = distance < 180;
    this.scaleNote.textContent =
      `${MAP_HALF * 2} × ${MAP_HALF * 2} m` +
      (this.layers.grid ? "  ·  50 m / 格" : "");
    this.tagLayer.classList.toggle("distant", distance > 108);
    const center = this.orbit.target;
    const nearEdge =
      Math.max(Math.abs(center.x), Math.abs(center.z)) > MAP_HALF - 65;
    this.boundary.visible = distance > 100 || nearEdge;
    this.boundary.material.depthTest = this.orbit.getPolarAngle() > 0.15;
    const span = Math.max(36, distance * 0.62);
    this.sun.target.position.set(center.x, 0, center.z);
    this.sun.position
      .set(-19, 32, 11)
      .multiplyScalar(span / 28)
      .add(this.sun.target.position);
    const shadow = this.sun.shadow.camera;
    if (shadow.right !== span) {
      Object.assign(shadow, {
        top: span,
        right: span,
        left: -span,
        bottom: -span,
        far: 3.5 * span,
      });
      shadow.updateProjectionMatrix();
    }
    const mapping = this.mapView && this.mode === "sim";
    const drone = this.frame?.drones[this.selected];
    const signal = drone?.mission ?? this.frame?.beacon;
    const hasScan = drone?.id === this.scanId;
    if (mapping && drone && signal) {
      this.beaconRing.position
        .copy(xyz(drone.position))
        .add(xyz(signal.relative));
      this.beaconRing.position.y += 0.035;
      this.beaconRing.scale.setScalar(signal.radius);
    }
    this.ceilingLayer.update(
      this.ceiling,
      center,
      distance,
      this.mode === "map",
      mapping,
      this.layers.ceiling,
    );
    this.beaconRing.visible = mapping && !!signal;
    this.history.mesh.visible = mapping && hasScan && !this.singleScan;
    this.latest.mesh.visible = hasScan && (mapping || this.layers.cloud);
    this.latest.mesh.material.depthTest = mapping;
    this.route.visible =
      !mapping && (this.mode === "route" || this.layers.paths);
    this.planned.visible = this.mode !== "route" && this.layers.paths;
    this.trailObjects.visible = this.layers.trails;
    this.corners.visible = this.mode === "map";
    this.marker.visible = this.drop.visible = this.mode !== "map";
    this.marker.position.copy(active.position);
    this.marker.position.y -= 0.37 * spec.modelScale;
    this.drop.position.copy(this.marker.position);
    this.drop.scale.y = Math.max(0.01, this.marker.position.y - 0.025);
    const place = (el: HTMLElement, p: T.Vector3, visible: boolean) => {
      p.project(this.camera);
      el.hidden = !visible || p.z > 1 || p.z < -1;
      el.style.left = (p.x + 1) * 50 + "%";
      el.style.top = (1 - p.y) * 50 + "%";
    };
    this.tagLayer.classList.toggle(
      "compact",
      this.host.clientWidth < 540 && distance > 24,
    );
    this.tags.forEach((el, i) => {
      el.className = "airTag" + (i === this.selected ? " chosen" : "");
      place(
        el,
        this.vehicles[i].position
          .clone()
          .addScaledVector(UP, 0.5 * spec.modelScale),
        this.layers.labels && this.mode === "sim",
      );
    });
    this.routeTags.forEach((el, i) => {
      const point = xyz(waypoint(this.routePoints[i]).position);
      const occupied =
        this.mode !== "route" &&
        this.vehicles.some((v) => v.position.distanceToSquared(point) < 0.81);
      place(el, point, this.route.visible && this.mode !== "map" && !occupied);
    });
    this.projectSelection?.();
    const compass = this.host.parentElement?.querySelector(
      ".compass",
    ) as HTMLElement;
    if (compass)
      compass.style.transform =
        "rotate(" + (this.orbit.getAzimuthalAngle() * 180) / Math.PI + "deg)";
    // Hide all ground truth, including terrain, sky, and future waypoints.
    const background = this.scene.background;
    const hidden = mapping
      ? this.root.children.filter(
          (o) => o.visible && !this.vehicles.includes(o as T.Group),
        )
      : [];
    if (mapping) {
      for (const obj of hidden) obj.visible = false;
      this.scene.background = this.night;
      this.scene.fog = null;
    }
    this.renderer.render(this.scene, this.camera);
    if (!this.cancelObjectDrag)
      this.rotationRings.render(
        this.renderer,
        this.camera,
        this.host.clientHeight,
      );
    if (mapping) {
      for (const obj of hidden) obj.visible = true;
      this.scene.background = background;
      this.scene.fog = fog;
    }
  }
  dispose() {
    this.cancelObjectDrag?.();
    cancelAnimationFrame(this.raf);
    this.observer.disconnect();
    this.orbit.dispose();
    this.snapBalls.dispose();
    clear(this.rotationRings.scene);
    clear(this.scene);
    this.sun.shadow.dispose();
    this.renderer.dispose();
    this.host.replaceChildren();
  }
}
export function portrait(canvas: HTMLCanvasElement) {
  const scene = new T.Scene(),
    renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(560, 280, false);
  const camera = new T.OrthographicCamera(-1.84, 1.84, 0.92, -0.92, 0.01, 30);
  camera.position.set(3.4, 2.27, 5);
  camera.zoom = 1 / spec.modelScale;
  camera.updateProjectionMatrix();
  camera.lookAt(0, 0, 0);
  scene.add(new T.HemisphereLight(0xffffff, 0xc3dbf0, 2.1));
  const l = new T.DirectionalLight(0xffffff, 2.7);
  l.position.set(4, 6, -1);
  scene.add(l);
  const rim = new T.DirectionalLight(0x89deff, 3);
  rim.position.set(-3, 3, -4);
  scene.add(rim);
  const model = aircraft();
  model.children.forEach((m) => {
    if (m instanceof T.Mesh && m.material.transparent)
      m.material.color.setHex(0x98b3c9);
  });
  scene.add(model);
  renderer.render(scene, camera);
  return () => {
    clear(scene);
    renderer.dispose();
  };
}
