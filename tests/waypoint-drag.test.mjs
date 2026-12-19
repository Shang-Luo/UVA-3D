import { test } from "node:test";
import assert from "node:assert/strict";
import { PerspectiveCamera, Vector3 } from "three";
import { slots, projectAxes, dragPosition } from "../src/waypoint-drag.ts";
import { projectCeiling, CeilingLayer } from "../src/ceiling.ts";

const point = { kind: "transit", radius: 0.4, position: [1.2, -2.5, 3.25] };
test("height control stays draggable above the camera and in a vertical view", () => {
  const camera = new PerspectiveCamera(48, 1.5, 0.1, 2000);
  const target = new Vector3(0, 2, 0);
  for (const eye of [
    [0, 9.6, 16.3],
    [0, 33, 0.01],
    [0, 14, 2],
  ]) {
    camera.position.set(...eye);
    camera.lookAt(target);
    camera.updateMatrixWorld();
    for (const height of [0.4, 6, 8, 60]) {
      const result = projectCeiling(camera, target, height, 1200, 800);
      assert.ok(result.y >= 245 && result.y <= 682);
      assert.ok(Math.sin(result.handles[2].angle) < -0.85);
      assert.ok(result.handles[2].scale > 0);
    }
  }
});

test("height layer can be hidden without changing the ceiling and stays out of the point cloud", () => {
  const layer = new CeilingLayer();
  const limit = Object.freeze({ enabled: true, height: 7.5 });
  const target = new Vector3(0, 0, 0);
  layer.update(limit, target, 16, true, false, true);
  assert.equal(layer.position.y, 7.5);
  assert.ok(layer.visible && !layer.surface.material.depthWrite);
  for (const editing of [true, false]) {
    layer.update(limit, target, 16, editing, false, false);
    assert.equal(layer.visible, false);
    layer.update(limit, target, 16, editing, false, true);
    assert.equal(layer.visible, true);
    assert.equal(layer.position.y, 7.5);
  }
  layer.update(limit, target, 400, false, true, true);
  assert.equal(layer.visible, false);
  layer.update({ ...limit, enabled: false }, target, 25, true, false, true);
  assert.equal(layer.visible, false);
});
const handle = { angle: 0, scale: 10, depthRate: 0, segment: "full" };
test("ceiling uses legal Z heights and an independent two-metre snap", () => {
  const ceiling = { kind: "ceiling", position: [0, 0, 5.4] };
  const z = (delta, snap) =>
    dragPosition(ceiling, 2, handle, delta, 0, snap)[2];
  assert.equal(z(18, true), 8);
  assert.equal(z(18, false), 7.2);
  assert.equal(z(-51, true), 5.4);
  assert.equal(z(-56, false), 0.4);
  assert.equal(z(600, false), 60);
  assert.equal(z(600, true), 5.4);
});
function project(position, eye) {
  const camera = new PerspectiveCamera(48, 1.5, 0.1, 2000);
  camera.position.set(...eye);
  camera.lookAt(new Vector3(0, 2, 0));
  camera.updateMatrixWorld();
  return projectAxes(camera, position, 1200, 800);
}
test("the eight radial tool slots are symmetric about both axes", () => {
  const angles = slots.map((a) => [a > 90 ? "L" : "R", a > 90 ? 180 - a : a]);
  for (const side of ["L", "R"])
    assert.deepEqual(
      angles.filter((a) => a[0] === side).map((a) => a[1]),
      [45, 15, -15, -45],
    );
  assert.equal(slots[0], 45);
});

test("screen drags recover the 3D axis coordinate across perspective and camera rotations", () => {
  for (const eye of [
    [7, 13, 14],
    [-11, 18, -23],
    [17, 15, -8],
  ]) {
    const here = project(point.position, eye);
    for (const i of [0, 1, 2]) {
      for (const delta of [-2.15, 1.35]) {
        const expected = point.position.slice();
        expected[i] = +(expected[i] + delta).toFixed(2);
        const to = project(expected, eye);
        const h = here.handles[i];
        const result = dragPosition(
          point,
          i,
          h,
          to.x - here.x - 12 * Math.sin(h.angle),
          to.y - here.y + 12 * Math.cos(h.angle),
          false,
        );
        assert.deepEqual(result, expected);
      }
    }
  }
});

test("snap rounds the dragged axis including altitude to a multiple of two", () => {
  assert.deepEqual(
    dragPosition(point, 0, handle, 16, 30, true),
    [2, -2.5, 3.25],
  );
  assert.deepEqual(
    dragPosition(point, 1, handle, -8, 30, true),
    [1.2, -4, 3.25],
  );
  assert.deepEqual(dragPosition(point, 2, handle, -8, 0, true), [1.2, -2.5, 2]);
  assert.deepEqual(
    dragPosition(point, 1, handle, -8, 0, false),
    [1.2, -3.3, 3.25],
  );
  assert.deepEqual(dragPosition(point, 1, handle, 0, 60, true), point.position);
});

test("dragging respects both map boundaries, legal flight heights and ground locking", () => {
  for (const axis of [0, 1, 2])
    for (const sign of [-1, 1]) {
      const expected = point.position.slice();
      expected[axis] = axis === 2 ? (sign < 0 ? 0.4 : 60) : sign * 200;
      assert.deepEqual(
        dragPosition(point, axis, handle, 1e5 * sign, 0, false),
        expected,
      );
      assert.deepEqual(
        dragPosition(point, axis, handle, 1e5 * sign, 0, true),
        point.position,
      );
    }
  assert.deepEqual(
    dragPosition(point, 0, handle, -22, 0, false),
    [-1, -2.5, 3.25],
  );
  const box = { kind: "container", position: [-3, 2, 3] };
  for (const snap of [false, true]) {
    assert.deepEqual(dragPosition(box, 2, handle, -40, 0, snap), box.position);
    assert.deepEqual(dragPosition(box, 2, handle, -31, 0, snap), box.position);
  }
  assert.deepEqual(dragPosition(box, 2, handle, -30, 0, true), [-3, 2, 0]);
  assert.deepEqual(dragPosition(box, 0, handle, 20, 0, false), [-1, 2, 3]);
  assert.deepEqual(
    dragPosition(point, 2, handle, -25, 0, true),
    point.position,
  );
  const pad = { kind: "land", radius: 1, position: [-3, 5, 0] };
  assert.deepEqual(dragPosition(pad, 2, handle, 100, 0, false), pad.position);
  assert.deepEqual(dragPosition(pad, 0, handle, 15, 0, true), [-2, 5, 0]);
});

test("overlapping axes have separate grab regions and the overhead view retains usable handles", () => {
  const aligned = project([0, 0, 2], [0, 12, 15]);
  assert.equal(aligned.handles[1].segment, "outer");
  assert.equal(aligned.handles[2].segment, "inner");
  const top = project([0, 0, 2], [0, 38, 0.0001]);
  const h = top.handles[2];
  assert.ok(h.scale > 0);
  assert.ok(dragPosition(point, 2, h, 50, -50, true)[2] > point.position[2]);
  assert.equal(project([0, -200, 2], [0, 3, 12]), null);
});
