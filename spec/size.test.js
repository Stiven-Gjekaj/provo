import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, statSync } from "node:fs";

const root = new URL("../", import.meta.url);
const folders = ["css/", "js/", "js/vendor/", "lang/", "manual/", "sell/", "tests/"];
const files = ["index.html", "icon.svg"];

// Count each file of the page without compression, also the files that load
// later. Thus the first load is always smaller than this number.
test("the full page is smaller than 200 KB", () => {
  const all = [
    ...files,
    ...folders.flatMap((folder) =>
      readdirSync(new URL(folder, root), { withFileTypes: true })
        .filter((entry) => entry.isFile())
        .map((entry) => folder + entry.name),
    ),
  ];
  const total = all.reduce((sum, name) => sum + statSync(new URL(name, root)).size, 0);
  assert.ok(total < 200_000, `The page has ${total} bytes.`);
  console.log(`The page has ${total} bytes.`);
});
