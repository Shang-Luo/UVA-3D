import { test } from "node:test";
import assert from "node:assert/strict";
import { launchHits, PointMap } from "../src/pointmap.ts";
import { RecordedCloud } from "../src/testing/cloud.ts";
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

test("spectator scans use the sensor at acquisition and deduplicate only history", () => {
  const map = new PointMap();
  const start = [11, -6, 3];
  map.reset(start);
  const points = launchHits(
    {
      origin: [12, -4, 3.13],
      points: [
        [0, 0, -3.13],
        [0.01, 0, -3.13],
        [1, 0, 0],
      ],
    },
    start,
  );
  assert.deepEqual(points[0], [1, 2, -3]);
  assert.equal(points.length, 3);
  map.integrate(points);
  map.integrate(points);
  assert.equal(map.count, 2);
  assert.match(map.ply(), /2.0000 2.0000 0.1300/);
  map.reset(start);
  map.integrate(points);
  assert.equal(map.count, 2);
});

test("custom scans evict old voxels and can later revisit them", () => {
  const map = new PointMap();
  for (let i = 0; i < 81; i++)
    map.integrate(Array.from({ length: 500 }, (_, k) => [i, k, 1]));
  assert.equal(map.count, 35000);
  map.integrate([
    [0, 0, 1],
    [80, 1, 1],
  ]);
  assert.equal(map.count, 35001);
});

test("test-mode scene overlays display only the active scan and keep replay history independent", () => {
  const scan = Buffer.from(new Int16Array([500, 1000, 1500]).buffer).toString(
    "base64",
  );
  const trace = {
    scans: [scan],
    frames: [0, 1, 2].map((x) => ({ scan: 0, hits: 1, pos: [[x, 0, 0]] })),
  };
  const cloud = new RecordedCloud(trace, 1);
  const [history, current] = cloud.children;
  cloud.show(2, "scene", false);
  assert.equal(cloud.visible, false);
  cloud.show(2, "scene", true);
  assert.equal(cloud.visible, true);
  assert.equal(current.material.depthTest, false);
  assert.equal(history.visible, false);
  assert.deepEqual(current.geometry.drawRange, { start: 1, count: 1 });
  cloud.show(2, "history", false);
  assert.equal(cloud.visible, true);
  assert.equal(current.material.depthTest, true);
  assert.equal(history.visible, true);
  assert.equal(history.geometry.drawRange.count, 1);
  cloud.show(0, "live", false);
  assert.deepEqual(current.geometry.drawRange, { start: 0, count: 1 });
  assert.equal(history.visible, false);
  cloud.show(0, "scene", false);
  assert.equal(cloud.visible, false);
});
