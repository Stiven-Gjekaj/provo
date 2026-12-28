import { test } from "node:test";
import assert from "node:assert/strict";
import { soundLevel } from "../js/level.js";

test("silence gives 0 and a loud sound gives 1", () => {
  assert.equal(soundLevel(new Float32Array(64)), 0);
  assert.equal(soundLevel(new Float32Array(64).fill(1)), 1);
});

test("a louder sound gives a higher level", () => {
  const soft = soundLevel(new Float32Array(64).fill(0.01));
  const loud = soundLevel(new Float32Array(64).fill(0.1));
  assert.ok(soft > 0 && loud > soft && loud < 1);
});
