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

test("only the controller projection can be sent to the Python worker", () => {
  const beacon = { kind: "land", relative: [2, 3, -2], radius: 0.8 };
  const sensors = { lidar: { points: [[0, 1, -1]], time: 0.1 } };
  const samples = { imu: [{ time: 0.1 }] };
  const observation = { id: "A", beacon, sensors, samples };
  const frame = {
    drones: [{ id: "A", position: [100, 200, 3], battery: 85, rpy: [0, 0, 1] }],
    vision: { poses: { A: { position: [100, 200, 3] } } },
    waypoints: scene.waypoints,
    obstacles: scene.obstacles,
    detail: { origin: [100, 200, 3.13] },
    target: 1,
    needControl: true,
    control: {
      drones: [
        {
          ...observation,
          position: [8, 9, 10],
          beacon: { ...beacon, target: 1 },
        },
      ],
      loop: true,
    },
  };
  assert.deepEqual(controlState(frame), { drones: [observation] });
  assert.throws(() => controlState({ ...frame, control: undefined }));
  assert.throws(() => controlState({ ...frame, needControl: false }));
  assert.deepEqual(
    controlState({
      ...frame,
      control: { drones: [{ ...observation, beacon: null }] },
    }).drones[0].beacon,
    null,
  );
});
