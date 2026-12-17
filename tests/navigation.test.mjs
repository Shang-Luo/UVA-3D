import { test } from "node:test";
import assert from "node:assert/strict";
import { Vector3 } from "three";
import { moveCamera } from "../src/navigation.ts";

const keys = (letters) => new Set([...letters].map((letter) => "Key" + letter));
function near(actual, expected) {
  assert.ok(
    actual.distanceTo(expected) < 1e-8,
    actual.toArray() + " vs " + expected.toArray(),
  );
}

test("WASD pans both the camera and the orbit center in the horizontal view frame", () => {
  const center = new Vector3(5, 2, -4);
  const eye = new Vector3(5, 8, 4);
  for (const [key, dx, dz] of [
    ["W", 0, -4],
    ["A", -4, 0],
    ["S", 0, 4],
    ["D", 4, 0],
  ]) {
    const p = eye.clone(),
      t = center.clone();
    moveCamera(p, t, keys(key), 1);
    near(p, eye.clone().add(new Vector3(dx, 0, dz)));
    near(t, center.clone().add(new Vector3(dx, 0, dz)));
  }
  moveCamera(eye, center, keys("E"), 1);
  moveCamera(eye, center, keys("W"), 1);
  near(center, new Vector3(1, 2, -4));
  near(eye, new Vector3(9, 8, -4));
});

test("Q/E orbit a panned center without changing elevation or zoom, even overhead", () => {
  for (const z of [13, 0.005]) {
    const center = new Vector3(19, 4, -7);
    const eye = new Vector3(19, 38, -7 + z);
    const start = eye.clone();
    moveCamera(eye, center, keys("Q"), 1);
    near(center, new Vector3(19, 4, -7));
    near(eye, new Vector3(19 - z, 38, -7));
    moveCamera(eye, center, keys("E"), 1);
    near(eye, start);
  }
});

test("diagonal movement is normalized, opposing keys cancel and speed is frame independent", () => {
  const offset = new Vector3(0, 6, 8);
  for (const fps of [15, 60, 144]) {
    const center = new Vector3(),
      eye = offset.clone();
    for (let i = 0; i < fps; i++) moveCamera(eye, center, keys("WD"), 1 / fps);
    near(center, new Vector3(1, 0, -1).setLength(4));
    near(eye, center.clone().add(offset));
    assert.equal(moveCamera(eye, center, keys("WASDQE"), 1), false);
    assert.equal(moveCamera(eye, center, keys(""), 1), false);
  }
});
