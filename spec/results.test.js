import { test } from "node:test";
import assert from "node:assert/strict";
import { makeResults } from "../js/results.js";

function fakeStorage() {
  const map = new Map();
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => map.set(key, value),
    removeItem: (key) => map.delete(key),
  };
}

test("the results stay after a reload", () => {
  const storage = fakeStorage();
  const results = makeResults(storage, "one");
  results.reset("mac", 60000);
  results.mark("alpha", "pass");
  assert.deepEqual(makeResults(storage, "one").data, { platform: "mac", time: 60000, marks: { alpha: "pass" } });
});

test("the results operate when the browser blocks the storage", () => {
  const block = () => {
    throw new Error("blocked");
  };
  const results = makeResults({ getItem: block, setItem: block, removeItem: block }, "one");
  results.reset("mac", 1);
  results.mark("alpha", "fail");
  assert.equal(results.data.marks.alpha, "fail");
});

test("each path keeps and clears its own marks", () => {
  const storage = fakeStorage();
  const one = makeResults(storage, "one");
  const two = makeResults(storage, "two");
  one.reset("mac", 1);
  two.reset("ios", 2);
  one.clear();
  assert.equal(one.data.platform, null);
  assert.equal(makeResults(storage, "one").data.platform, null);
  assert.equal(makeResults(storage, "two").data.platform, "ios");
});

test("a new run keeps only its own values", () => {
  const storage = fakeStorage();
  const results = makeResults(storage, "one");
  results.reset("mac", 1, { seller: true });
  assert.equal(makeResults(storage, "one").data.seller, true);
  results.reset("mac", 2);
  assert.equal(makeResults(storage, "one").data.seller, undefined);
});
