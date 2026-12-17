import { test } from "node:test";
import assert from "node:assert/strict";
import { PointMap } from "../src/pointmap.ts";
import { waypoint } from "../src/types.ts";

test("the Three.js overlay and PLY agree on launch-relative ENU", () => {
  const map = new PointMap();
  map.reset([9, 5, 2.5]);
  map.append(
    [
      [2, 3, -1],
      [0, 0, -2.5],
    ],
    2,
  );
  assert.deepEqual(map.mesh.position.toArray(), [9, 2.5, -5]);
  const geom = map.mesh.geometry;
  assert.deepEqual(
    Array.from(geom.getAttribute("position").array.slice(0, 3)),
    [2, -1, -3],
  );
  assert.equal(geom.drawRange.count, 2);
  assert.match(map.ply(), /element vertex 2/);
  assert.match(map.ply(), /2.0000 3.0000 -1.0000/);
});

test("delta updates respect backend point eviction and reset", () => {
  const map = new PointMap();
  map.append(
    [
      [1, 0, 0],
      [2, 0, 0],
    ],
    2,
  );
  map.append([], 2);
  map.append(
    [
      [3, 0, 0],
      [4, 0, 0],
    ],
    3,
  );
  assert.equal(map.mesh.geometry.drawRange.count, 3);
  assert.deepEqual(
    map
      .ply()
      .trim()
      .split("\n")
      .slice(8)
      .map((s) => parseFloat(s)),
    [2, 3, 4],
  );
  map.reset([0, 0, 1]);
  assert.equal(map.mesh.geometry.drawRange.count, 0);
  assert.match(map.ply(), /element vertex 0/);
});

test("legacy coordinates become mid-flight beacons without changing landing types", () => {
  assert.deepEqual(waypoint([1, 3, 2]), {
    kind: "transit",
    position: [1, 3, 2],
    radius: 0.4,
  });
  const pad = { kind: "land", position: [1, 3, 0], radius: 2.5 };
  assert.deepEqual(waypoint(pad), pad);
});
