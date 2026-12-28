import { test } from "node:test";
import assert from "node:assert/strict";
import { qrMatrix } from "../js/qr.js";

test("the QR code has the three corner marks", () => {
  const matrix = qrMatrix("https://example.github.io/provo/?lang=sq");
  const end = matrix.length - 7;
  for (const [y, x] of [[0, 0], [0, end], [end, 0]]) {
    assert.ok(matrix[y].slice(x, x + 7).every(Boolean));
    assert.ok(matrix[y + 3][x + 3]);
    assert.ok(!matrix[y + 1][x + 1]);
  }
});
