import { test } from "node:test";
import assert from "node:assert/strict";
import { Box3, Vector3 } from "three";
import { aircraft, obstacle } from "../src/models.ts";
import { droneWidth } from "../src/types.ts";
import dimensions from "../backend/dimensions.json" with { type: "json" };

function checkBounds(object, min, max) {
  const box = new Box3().setFromObject(object, true);
  for (const [actual, expected] of [
    [box.min, min],
    [box.max, max],
  ]) {
    assert.ok(
      actual.distanceTo(new Vector3(...expected)) < 1e-5,
      "Expected " + expected + ", got " + actual.toArray(),
    );
  }
}

test("rotor span is measured in metres including the swept discs", () => {
  const mesh = aircraft();
  const size = new Box3().setFromObject(mesh, true).getSize(new Vector3());
  assert.equal(droneWidth, 0.96);
  assert.ok(Math.abs(size.x - droneWidth) < 0.001);
  assert.ok(Math.abs(size.z - droneWidth) < 0.001);
  assert.ok(size.y > 0.28 && size.y < 0.32);
});

for (const [kind, size] of Object.entries(dimensions.obstacles)) {
  test(kind + " mesh respects editable dimensions and base elevation", () => {
    const { w, d, h } = size;
    for (const [width, depth] of [
      [w, d],
      [d, w],
    ]) {
      const obj = obstacle({ kind, x: 1, y: 2, z: 3, w: width, d: depth, h });
      checkBounds(
        obj,
        [1 - width / 2, 3, -2 - depth / 2],
        [1 + width / 2, 3 + h, -2 + depth / 2],
      );
    }
  });
}
