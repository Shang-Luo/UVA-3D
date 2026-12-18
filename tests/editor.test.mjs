import { test } from "node:test";
import assert from "node:assert/strict";
import { PerspectiveCamera, Vector3 } from "three";
import { EditHistory, MAX_UNDO } from "../src/edit-history.ts";
import {
  cornerAxes,
  dimensions,
  flipRotation,
  modelAnchors,
  resizeCorner,
  translateGroup,
  modelTargets,
  visiblePlacement,
} from "../src/placement.ts";
import { containerPose } from "../src/container.ts";

const box = {
  kind: "box",
  id: "B",
  x: -4,
  y: 1,
  z: 8,
  w: 3,
  d: 2,
  h: 5,
  rotation: [22.3, -34, 52.5],
};
const scene = {
  obstacles: [box],
  waypoints: [[1, 2, 3]],
  cruise: 2,
  loop: false,
  algorithm: "custom",
};
const world = ([x, y, z]) => new Vector3(x, z, -y);

test("undo restores ceiling toggles and heights without replacing other edits", () => {
  const history = new EditHistory();
  const enabled = { ...scene, ceiling: { enabled: true, height: 6 } };
  const raised = { ...scene, ceiling: { enabled: true, height: 8 } };
  const disabled = { ...scene, ceiling: { enabled: false, height: 8 } };
  history.record(scene, enabled, "enable");
  history.record(enabled, raised, "drag");
  history.record(raised, disabled, "disable");
  history.record(disabled, structuredClone(disabled), "no change");
  assert.equal(history.size, 3);
  const restored = history.undo({ ...disabled, cruise: 1 });
  assert.equal(restored.scene.cruise, 1);
  assert.deepEqual(restored.scene.ceiling, raised.ceiling);
  const lower = history.undo(restored.scene);
  assert.deepEqual(lower.scene.ceiling, enabled.ceiling);
  assert.equal(history.undo(lower.scene).scene.ceiling, undefined);
});

test("each vertex resizes a rotated box along its local edge while keeping its opposite fixed", () => {
  for (const rotation of [
    [0, 0, 0],
    box.rotation,
    [0, 90, 35],
    [-50, 7, -82],
  ]) {
    const original = { ...box, rotation };
    const anchors = modelAnchors(original).map(world);
    for (let i = 0; i < 8; i++) {
      const basis = cornerAxes(original, i);
      for (const [axis, dim] of dimensions.entries()) {
        for (const delta of [-0.65, 0.65]) {
          const changed = resizeCorner(original, i, axis, delta, false);
          assert.equal(changed[dim], original[dim] + delta);
          assert.deepEqual(changed.rotation, rotation);
          const after = modelAnchors(changed).map(world);
          assert.ok(anchors[i ^ 7].distanceTo(after[i ^ 7]) < 1e-7);
          for (let j = 0; j < 8; j++) {
            const expected = anchors[j].clone();
            if (!((i ^ j) & (4 >> axis)))
              expected.addScaledVector(basis[axis], delta);
            assert.ok(expected.distanceTo(after[j]) < 1e-7);
          }
          assert.ok(
            Math.abs(Math.min(...after.map((v) => v.y)) - changed.z) < 1e-7,
          );
        }
      }
    }
  }
});

test("size snap quantizes only the edited edge and refuses inverted, underground or out-of-map results", () => {
  const changed = resizeCorner(box, 2, 0, 2.15, true);
  assert.equal(changed.w, 6);
  assert.equal(changed.h, box.h);
  assert.equal(changed.d, box.d);
  assert.ok(
    world(modelAnchors(changed)[5]).distanceTo(world(modelAnchors(box)[5])) <
      1e-7,
  );
  const ground = { ...box, z: 0, rotation: [0, 0, 0] };
  for (const [axis, delta] of [
    [2, 2],
    [0, -3],
    [0, -2.95],
    [1, 79],
    [1, Infinity],
    [0, 0],
  ]) {
    assert.equal(resizeCorner(ground, 0, axis, delta, false), ground);
  }
  const edge = { ...ground, x: 199 };
  assert.equal(resizeCorner(edge, 7, 0, 3, true), edge);
});

test("four keyboard turns preserve an arbitrarily tilted box", () => {
  let turned = box;
  for (let i = 0; i < 4; i++)
    turned = { ...turned, rotation: flipRotation(turned, "KeyD", 0.84) };
  const before = containerPose(box),
    after = containerPose(turned);
  for (const axis of [new Vector3(0, 0, 1), new Vector3(0, 1, 0)]) {
    assert.ok(
      axis
        .clone()
        .applyEuler(before.rotation)
        .distanceTo(axis.clone().applyEuler(after.rotation)) < 1e-7,
    );
  }
});

test("dragging a selection preserves relative positions and rejects the whole move if any member would leave the map", () => {
  const group = [
    box,
    { ...box, id: "C", kind: "container", x: 10, y: 3, z: 4 },
    { ...box, id: "R", kind: "rock" },
  ];
  const moved = translateGroup(group, [0, 1], 1, [4, 9, 2]);
  assert.deepEqual(moved[0], { ...box, x: -10, y: 7, z: 6 });
  assert.equal(moved[2], group[2]);
  assert.equal(translateGroup(group, [0, 1], 0, [190, 9, 6]), undefined);
  assert.equal(translateGroup(group, [0, 1], 0, [0, 0, 0]), undefined);
  assert.equal(group[1].x, 10);
});

test("undo restores mixed edits in order without rolling back aircraft or retaining no-op edits", () => {
  const history = new EditHistory();
  const added = { ...scene, obstacles: [box, { ...box, id: "C" }] };
  const route = {
    ...added,
    waypoints: [
      [4, 2, 3],
      [1, 2, 3],
    ],
    cruise: 4,
    loop: true,
  };
  const cleared = { ...route, obstacles: [] };
  history.record(scene, structuredClone(scene), "unchanged");
  history.record(scene, added, "create");
  history.record(added, route, "route");
  history.record(route, cleared, "clear");
  assert.equal(history.size, 3);
  const drones = [{ id: "A", sensors: { tof: { hz: 30 } } }];
  let current = { ...cleared, drones };
  for (const [label, expected] of [
    ["clear", route],
    ["route", added],
    ["create", scene],
  ]) {
    const undo = history.undo(current);
    assert.equal(undo.label, label);
    assert.deepEqual(undo.scene, { ...expected, drones });
    assert.equal(undo.scene.drones, drones);
    current = undo.scene;
  }
  assert.equal(history.undo(current), undefined);
});
test("undo starts at ten steps and trims the oldest edits on a settings change", () => {
  const history = new EditHistory();
  assert.equal(history.capacity, 10);
  let current = scene;
  for (let i = 1; i <= 12; i++) {
    const after = { ...scene, obstacles: [{ ...box, x: i }] };
    history.record(current, after, String(i));
    current = after;
  }
  assert.equal(history.size, 10);
  history.capacity = 2;
  assert.equal(history.size, 2);
  current = history.undo(current).scene;
  assert.equal(current.obstacles[0].x, 11);
  assert.equal(history.undo(current).scene.obstacles[0].x, 10);
  assert.equal(history.size, 0);
  history.capacity = 5000;
  assert.equal(history.capacity, MAX_UNDO);
  history.capacity = 0;
  assert.equal(history.capacity, 1);
  history.clear();
});

test("dragging can show reference points without snapping, snap to a face or grid, or temporarily bypass both", () => {
  const camera = new PerspectiveCamera(48, 1, 0.1, 150);
  camera.position.set(0, 10, 14);
  camera.lookAt(0, 2, 0);
  camera.updateMatrixWorld();
  const target = {
    ...box,
    x: 0,
    y: 0,
    z: 0,
    w: 4,
    d: 4,
    h: 3,
    rotation: [0, 0, 0],
  };
  const drag = (p, grid, models, free = false) =>
    visiblePlacement(
      p,
      grid || !models,
      modelTargets(models ? [target] : []),
      camera,
      [],
      900,
      900,
      { grid, free },
    );
  const cursor = [1.9, 2.1, 0];
  const reference = drag(cursor, false, false);
  assert.ok(reference.nearby.length > 0);
  assert.equal(reference.selected, undefined);
  assert.deepEqual(drag(cursor, true, false).selected, [2, 2, 0]);
  const top = [0, 0, 3];
  const center = drag(top, false, true);
  assert.deepEqual(center.selected, top);
  assert.ok(center.faces.length > 0);
  assert.deepEqual(drag([2, 2, 3], true, true).selected, [2, 2, 3]);
  const held = drag(top, true, true, true);
  assert.equal(held.selected, undefined);
  assert.ok(held.faces.length > 0);
});
