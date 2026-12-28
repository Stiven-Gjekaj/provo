import { test } from "node:test";
import assert from "node:assert/strict";
import { makeResults } from "../js/results.js";

function fakeStorage() {
  const map = new Map();
  return { getItem: (key) => map.get(key) ?? null, setItem: (key, value) => map.set(key, value) };
}

test("the results stay after a reload", () => {
  const storage = fakeStorage();
  const results = makeResults(storage);
  results.reset("mac", 60000);
  results.mark("alpha", "pass");
  assert.deepEqual(makeResults(storage).data, { platform: "mac", time: 60000, marks: { alpha: "pass" } });
});

test("the results operate when the browser blocks the storage", () => {
  const block = () => {
    throw new Error("blocked");
  };
  const results = makeResults({ getItem: block, setItem: block });
  results.reset("mac", 1);
  results.mark("alpha", "fail");
  assert.equal(results.data.marks.alpha, "fail");
});
