import { test } from "node:test";
import assert from "node:assert/strict";
import { controlState, restoreScene } from "../src/client.ts";

const drone = { id: "A", sensors: { lidar: { enabled: true, hz: 10 } } };
const scene = {
  algorithm: "custom",
  drones: [drone],
  cruise: 2.5,
  loop: true,
  obstacles: [{ id: "wall" }],
  waypoints: [[1, 2, 3], { kind: "land", position: [4, 5, 0], radius: 1.2 }],
};

test("old scenes retain edits, drones and typed waypoints across migration", () => {
  const single = restoreScene({ ...scene, algorithm: "avoid" });
  assert.equal(single.algorithm, "beacon");
  assert.equal(single.cruise, 2);
  assert.deepEqual(single.waypoints, scene.waypoints);
  const fleet = {
    ...scene,
    algorithm: "formation",
    drones: [drone, { ...drone, id: "B" }],
  };
  assert.deepEqual(restoreScene(fleet), { ...fleet, algorithm: "custom" });
  assert.equal(
    restoreScene({ ...scene, algorithm: "hover" }).algorithm,
    "custom",
  );
  assert.equal(
    restoreScene({
      ...scene,
      algorithm: "avoid",
      drones: [{ sensors: { lidar: { enabled: false, hz: 10 } } }],
    }).algorithm,
    "custom",
  );
  assert.deepEqual(restoreScene(scene), scene);
  assert.throws(() => restoreScene({ ...scene, algorithm: "unknown" }));
});

test("step receives both legacy coordinates and full waypoint details", () => {
  const frame = {
    tick: 20,
    time: 0.1,
    physicsHz: 200,
    controlTicks: 20,
    drones: [{ id: "A", samples: { imu: [{ time: 0.1 }] } }],
  };
  const state = controlState(frame, scene);
  assert.equal(state.dt, 0.1);
  assert.deepEqual(state.drones, frame.drones);
  assert.deepEqual(state.waypoints, [
    [1, 2, 3],
    [4, 5, 0],
  ]);
  assert.deepEqual(state.waypointDetails, [
    { kind: "transit", position: [1, 2, 3], radius: 0.4 },
    scene.waypoints[1],
  ]);
  assert.deepEqual(state.obstacles, scene.obstacles);
  assert.equal(state.loop, true);
  assert.equal(state.cruise, 2.5);
  assert.equal(scene.waypoints[1].kind, "land");
});
