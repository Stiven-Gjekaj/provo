import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import manual from "../manual/index.js";
import tests from "../tests/index.js";
import { PLATFORMS } from "../js/device.js";

const english = JSON.parse(readFileSync(new URL("../lang/en.json", import.meta.url), "utf8"));

test("the index lists each test file", () => {
  const files = readdirSync(new URL("../tests/", import.meta.url)).filter((name) => name !== "index.js");
  assert.deepEqual(files.sort(), tests.map(({ id }) => `${id}.js`).sort());
});

test("each test has its functions and texts", () => {
  for (const { id, supported, start } of tests) {
    assert.equal(typeof supported, "function", id);
    assert.equal(typeof start, "function", id);
    for (const key of ["title", "how", "look", "unsupported"]) assert.ok(english.tests[id]?.[key], `${id}.${key}`);
  }
});

test("each manual check has steps for each platform", () => {
  for (const id of manual) {
    for (const platform of PLATFORMS) assert.ok(english.manual[id].steps[platform].length > 0, `${id}.${platform}`);
  }
});

test("each identifier is unique and fits in the report address", () => {
  const ids = [...tests.map(({ id }) => id), ...manual];
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) {
    assert.match(id, /^[a-z0-9]+$/);
    assert.ok(!["home", "other", "report"].includes(id));
  }
});

test("Account lock is the last manual check", () => {
  assert.equal(manual.at(-1), "lock");
});
