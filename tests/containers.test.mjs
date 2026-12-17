import { test } from "node:test";
import assert from "node:assert/strict";
import { Box3, Mesh, PerspectiveCamera, SphereGeometry, Vector3 } from "three";
import {
  containerPose,
  projectRings,
  ringAngle,
  turn,
  wrap,
} from "../src/container.ts";
import { obstacle } from "../src/models.ts";
import { RotationRings } from "../src/rotation-rings.ts";
import {
  newObstacle,
  placement,
  modelAnchors,
  modelTargets,
  visiblePlacement,
  flipRotation,
} from "../src/placement.ts";

const box = { kind: "container", x: 1, y: -3, z: 2, w: 6, d: 2, h: 2 };
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, a + " vs " + b);

test("confirming a preview preserves its shape and paint even above ground", () => {
  const existing = [{ id: "OBJ-1" }, { id: "OBJ-3" }];
  for (const kind of ["container", "rock", "box", "column"]) {
    const draft = newObstacle(existing, kind);
    const placed = newObstacle(existing, kind, [52, -5, 10]);
    assert.equal(draft.id, "OBJ-2");
    assert.deepEqual(placed, { ...draft, x: 52, y: -5, z: 10 });
    function mesh(o) {
      return obstacle(o).getObjectByProperty("isMesh", true).geometry
        .attributes;
    }
    const a = mesh(draft),
      b = mesh(placed);
    for (const attr of ["position", "color"])
      assert.deepEqual(a[attr].array, b[attr].array);
  }
});

test("grid placements are 2 m multiples inside a 10 m sphere, with map bounds", () => {
  const { nearby, selected } = placement([0.3, -1.2, 0], true, []);
  assert.deepEqual(selected, [0, -2, 0]);
  assert.ok(
    nearby.every(
      ([x, y, z]) =>
        x % 2 === 0 &&
        y % 2 === 0 &&
        z === 0 &&
        Math.hypot(x - 0.3, y + 1.2) <= 10,
    ),
  );
  assert.equal(placement([0, 0, 0], true, []).nearby.length, 81);
  assert.equal(placement([0, 0, 10], true, []).nearby.length, 1);
  assert.equal(placement([0, 0, 10.01], true, []).nearby.length, 0);
  assert.ok(
    placement([199, 199, 0], true, []).nearby.every(
      ([x, y]) => x <= 200 && y <= 200,
    ),
  );
});

test("free placement and combined snapping pick only a nearby anchor", () => {
  assert.deepEqual(placement([1, 1, 0], false, []), {
    selected: undefined,
    nearby: [],
  });
  const top = [1.2, 2, 3];
  assert.deepEqual(placement([1, 2, 3], true, [top]).selected, top);
  assert.deepEqual(placement([1.9, 2, 0], true, [top]).selected, [2, 2, 0]);
  assert.deepEqual(
    placement([0, 0, 0], false, [
      [6, 0, 8],
      [6, 0, 8.1],
    ]).nearby,
    [[6, 0, 8]],
  );
  for (const kind of ["column", "rock"])
    assert.deepEqual(modelAnchors({ ...box, kind }), [[1, -3, 2]]);
  assert.equal(modelAnchors({ ...box, kind: "box" }).length, 8);
});

test("rotated model bounds, ground clearance and eight snap corners agree", () => {
  for (const rotation of [
    [0, 0, 90],
    [0, 45, 0],
    [35, -50, 70],
  ]) {
    const o = { ...box, rotation };
    const points = modelAnchors(o);
    assert.equal(points.length, 8);
    near(Math.min(...points.map((p) => p[2])), 2);
    const g = obstacle(o);
    g.updateMatrixWorld();
    const { center } = containerPose(o);
    near(center[2], g.position.y);
    for (const p of points) {
      const corner = new Vector3(p[0], p[2], -p[1]);
      g.worldToLocal(corner);
      for (const v of corner.toArray()) near(Math.abs(v), 0.5);
    }
  }
  const yaw = modelAnchors({ ...box, rotation: [0, 0, 90] });
  assert.deepEqual(yaw[0], [2, -6, 2]);
  near(
    containerPose({ ...box, rotation: [0, 45, 0] }).center[2],
    2 + Math.sqrt(8),
  );
});

test("projected ring samples give continuous angles on each of three planes", () => {
  const camera = new PerspectiveCamera(48, 1.3, 0.1, 1000);
  camera.position.set(12, 16, 18);
  camera.lookAt(0, 2, 0);
  camera.updateMatrixWorld();
  const rings = projectRings(camera, box, 1040, 800);
  for (const ring of rings) {
    for (const i of [1, 17, 94, 119])
      near(ringAngle(ring, ring[i][0], ring[i][1]), i * 3);
  }
  near(wrap(2 - 359), 3);
  near(wrap(359 - 2), -3);
  assert.equal(turn(17, 9, true), 30);
  assert.equal(turn(-17, -9, true), -30);
  assert.equal(turn(17, 9, false), 26);
  assert.equal(turn(0, 358, true), 0);
});

test("blocked anchors never snap, and all four visible corners are required for a face", () => {
  const item = { ...box, x: 0, y: 0, z: 0, w: 6, d: 4, h: 3 };
  const targets = modelTargets([item]);
  const body = obstacle(item);
  body.updateMatrixWorld();
  const camera = new PerspectiveCamera(48, 1, 0.1, 100);
  camera.position.set(0, 10, 14);
  camera.lookAt(0, 2, 0);
  camera.updateMatrixWorld();
  const solids = [body.getObjectByProperty("isMesh", true)];
  const snap = (p, ground = false) =>
    visiblePlacement(p, ground, targets, camera, solids, 900, 900);
  const surface = [0, 0, 3];
  const top = snap(surface);
  assert.equal(top.nearby.length, 6);
  assert.equal(top.faces.length, 1);
  assert.equal(top.faces[0].corners.length, 4);
  assert.deepEqual(top.selected, surface);
  const blocked = snap([0, 0, 0], true);
  assert.ok(!blocked.nearby.some((p) => p.every((n) => n === 0)));
  assert.notDeepEqual(blocked.selected, [0, 0, 0]);
  const blocker = new Mesh(new SphereGeometry(0.2));
  blocker.position.lerpVectors(camera.position, new Vector3(-3, 3, -2), 0.5);
  blocker.updateMatrixWorld();
  solids.push(blocker);
  const partial = snap(surface);
  assert.equal(partial.nearby.length, 5);
  assert.equal(partial.faces.length, 0);
  assert.notDeepEqual(partial.selected, surface);
  blocker.position.lerpVectors(camera.position, new Vector3(0, 3, 0), 0.5);
  blocker.updateMatrixWorld();
  const hidden = snap(surface);
  assert.equal(hidden.nearby.length, 6);
  assert.equal(hidden.faces.length, 0);
});

test("a face uses projected CSS pixels and requires all corners within the search sphere", () => {
  const camera = new PerspectiveCamera(45, 1, 0.1, 200);
  camera.position.set(0, 10, 0);
  camera.up.set(0, 0, -1);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();
  const p = { ...box, kind: "box", x: 0, y: 0, z: 0, h: 2, w: 4, d: 4 };
  const unit = (2 * 8) / (900 * camera.projectionMatrix.elements[0]);
  const testAt = (px, item = p) => {
    const mesh = obstacle(item);
    mesh.updateMatrixWorld();
    return visiblePlacement(
      [px * unit, 0, 2],
      false,
      modelTargets([item]),
      camera,
      [mesh.getObjectByProperty("isMesh", true)],
      900,
      900,
    );
  };
  assert.deepEqual(testAt(49.99).selected, [0, 0, 2]);
  assert.equal(testAt(50.01).faces.length, 0);
  assert.equal(testAt(0, { ...p, w: 22 }).faces.length, 0);
  const turned = { ...p, rotation: [0, 0, 90] };
  assert.deepEqual(testAt(0, turned).selected, [0, 0, 2]);
});

test("quarter turns are camera-relative, reversible and keep the preview on its target", () => {
  for (const kind of ["box", "container", "column", "rock"]) {
    const o = newObstacle([], kind, [1, 2, 3]);
    assert.deepEqual(flipRotation(o, "KeyW", 0), [-90, 0, 0]);
    assert.deepEqual(flipRotation(o, "KeyD", 0), [0, 90, 0]);
    assert.deepEqual(flipRotation(o, "KeyW", Math.PI / 2), [0, -90, 0]);
    for (const key of ["KeyW", "KeyA", "KeyS", "KeyD"]) {
      let model = o;
      for (let i = 0; i < 4; i++) {
        model = { ...model, rotation: flipRotation(model, key, 0) };
        const bounds = new Box3().setFromObject(obstacle(model), true);
        near(bounds.min.y, 3);
        if (!i)
          near(
            bounds.max.y,
            3 + (key === "KeyW" || key === "KeyS" ? o.d : o.w),
          );
      }
      assert.deepEqual(model.rotation, [0, 0, 0]);
    }
  }
});

test("depth-tested ring meshes follow the same projection as dragging, even at crossings", () => {
  const camera = new PerspectiveCamera(48, 1, 0.1, 100);
  camera.position.set(7, 8, 12);
  camera.lookAt(1, 3, 3);
  camera.updateMatrixWorld();
  const overlay = new RotationRings();
  overlay.object = { ...box, rotation: [15, 30, 20] };
  const renderer = {
    autoClear: true,
    clearDepth() {},
    render(scene) {
      scene.updateMatrixWorld();
    },
  };
  overlay.render(renderer, camera, 1000);
  assert.equal(renderer.autoClear, true);
  const rings = projectRings(camera, overlay.object, 1000, 1000);
  const seen = new Set();
  for (const [i, ring] of rings.entries()) {
    for (const [x, y] of ring.filter((_, j) => j % 5 === 0)) {
      const picked = overlay.pick(camera, x / 500 - 1, 1 - y / 500);
      assert.notEqual(picked, undefined);
      if (picked === i) seen.add(i);
    }
  }
  assert.equal(seen.size, 3);
});
