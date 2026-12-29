import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import languages from "../lang/index.js";
import { apps, devices } from "../sell/index.js";
import { DEVICE_STEPS, STEPS } from "../js/sell-path.js";

const texts = (code) => JSON.parse(readFileSync(new URL(`../lang/${code}.json`, import.meta.url), "utf8"));
const load = async (get) => (await get()).default;
const files = { apps: await load(apps) };
for (const [id, get] of Object.entries(devices)) files[id] = await load(get);
const steps = Object.values(files).flatMap(({ id, steps: all }) =>
  Object.entries(all).map(([step, value]) => ({ name: `${id}.${step}`, ...value })),
);

// The maker of each device, and the makers of the apps.
const OFFICIAL = /^https:\/\/((support|faq|www)\.)(apple|google|samsung|microsoft|whatsapp)\.com\//;

test("the index lists each device file", () => {
  const names = readdirSync(new URL("../sell/", import.meta.url)).filter((name) => name !== "index.js");
  assert.deepEqual(names.sort(), Object.keys(files).map((id) => `${id}.js`).sort());
  for (const [id, file] of Object.entries(files)) assert.equal(file.id, id);
});

test("each device has a version, a date, and all steps", () => {
  for (const id of Object.keys(devices)) {
    assert.ok(files[id].version, id);
    for (const step of DEVICE_STEPS) assert.ok(files[id].steps[step], `${id}.${step}`);
  }
  for (const { id, checked } of Object.values(files)) {
    assert.match(checked, /^\d{4}-\d{2}-\d{2}$/, id);
    assert.ok(Date.parse(checked) <= Date.now(), id);
  }
});

test("each step links an official page", () => {
  for (const { name, sources } of steps) {
    assert.ok(sources.length > 0, name);
    for (const [title, url] of sources) {
      assert.ok(title, name);
      assert.match(url, OFFICIAL, name);
    }
  }
});

test("each step has the same number of lines in each language", () => {
  for (const step of steps) {
    assert.ok(step.en.length > 0, step.name);
    for (const { code } of languages) {
      assert.equal(step[code]?.length, step.en.length, `${step.name}.${code}`);
      for (const line of step[code]) assert.notEqual(line.trim(), "", `${step.name}.${code}`);
    }
  }
});

test("no step says that a device is good", () => {
  for (const { name, en } of steps) assert.doesNotMatch(en.join(" "), /\bgood\b/i, name);
});

test("each step has a title", () => {
  const { sell } = texts("en");
  for (const step of STEPS) assert.ok(sell[step]?.title, step);
});

test("each device has a name in each language", () => {
  for (const { code } of languages) {
    const { platforms } = texts(code);
    for (const id of Object.keys(devices)) assert.ok(platforms[id], `${code}.${id}`);
  }
});
