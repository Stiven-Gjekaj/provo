import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);

// Follow the static imports. An `import()` loads later, so it does not count.
function findImports(url, found = new Set()) {
  if (found.has(url.href)) return found;
  found.add(url.href);
  const code = readFileSync(url, "utf8");
  for (const [, path] of code.matchAll(/^\s*(?:import|export)\s(?:[^;"']*?\sfrom\s*)?["'](\.[^"']+)["']/gm)) {
    findImports(new URL(path, url), found);
  }
  return found;
}

test("index.html loads each start file early", () => {
  const html = readFileSync(new URL("index.html", root), "utf8");
  const early = [...html.matchAll(/<link rel="modulepreload" href="([^"]+)"/g)].map(([, path]) => path);
  const app = new URL("js/app.js", root);
  const needed = [...findImports(app)].filter((href) => href !== app.href).map((href) => href.slice(root.href.length));
  assert.ok(needed.length > 0);
  assert.deepEqual(early.sort(), needed.sort(), "Change the modulepreload lines in index.html.");
});
