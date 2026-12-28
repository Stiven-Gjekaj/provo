import { test } from "node:test";
import assert from "node:assert/strict";
import { makeGrid, squareAt } from "../js/grid.js";

const rect = { left: 0, top: 0, width: 96, height: 144 };

test("the squares fill the screen", () => {
  assert.deepEqual(makeGrid(96, 144), { columns: 2, rows: 3, total: 6 });
  assert.deepEqual(makeGrid(5, 5), { columns: 1, rows: 1, total: 1 });
});

test("a point gives its square, also at the edges", () => {
  const grid = makeGrid(96, 144);
  assert.equal(squareAt(grid, rect, 0, 0), 0);
  assert.equal(squareAt(grid, rect, 60, 50), 3);
  assert.equal(squareAt(grid, rect, 96, 144), 5);
  assert.equal(squareAt(grid, rect, -3, 200), 4);
});
