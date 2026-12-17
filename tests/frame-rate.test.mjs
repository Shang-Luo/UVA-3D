import { test } from "node:test";
import assert from "node:assert/strict";
import { FramePacer, RateMeter } from "../src/performance.ts";

test("fractional deadlines preserve the requested average without exceeding the display rate", () => {
  for (const hz of [60, 90, 120, 144, 240]) {
    for (const value of [1, 15, 24, 30, 37, 60, 90, 120, 240]) {
      const pacer = new FramePacer();
      pacer.setLimit({ enabled: true, value });
      let draws = 0;
      for (let i = 0; i < 10 * hz; i++)
        if (pacer.allow((i * 1000) / hz)) draws++;
      assert.equal(
        draws,
        Math.min(hz, value) * 10,
        hz + " Hz, " + value + " fps",
      );
    }
  }
});
test("idle gaps do not accumulate work, and changing or disabling the limit works immediately", () => {
  const pacer = new FramePacer();
  pacer.setLimit({ enabled: true, value: 1 });
  assert.ok(pacer.allow(10));
  assert.ok(!pacer.allow(28));
  assert.ok(pacer.allow(60100));
  assert.ok(!pacer.allow(60116));
  pacer.setLimit({ enabled: true, value: 30 });
  assert.ok(pacer.allow(60117));
  assert.ok(!pacer.allow(60132));
  pacer.setLimit({ enabled: false, value: 30 });
  assert.ok(pacer.allow(60133));
  assert.ok(pacer.allow(60145));
});
test("step statistics are independent of rendering and handle reset and pause", () => {
  const meter = new RateMeter();
  meter.reset(100, 0);
  for (let n = 0; n < 3; n++) meter.drawn();
  assert.deepEqual(meter.sample(1600, 300), { fps: 2, steps: 200 });
  assert.deepEqual(meter.sample(2600, 300), { fps: 0, steps: 0 });
  meter.reset(2700, 0);
  assert.deepEqual(meter.sample(3700, 400), { fps: 0, steps: 400 });
});
