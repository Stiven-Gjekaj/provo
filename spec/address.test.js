import { test } from "node:test";
import assert from "node:assert/strict";
import { pageAddress, readMode, reportAddress, shortAddress } from "../js/address.js";

const page = "https://example.github.io/provo/index.html?lang=en&x=1#r=old";

test("an address has only the values that the page gives", () => {
  assert.equal(pageAddress(page, { lang: "sq" }), "https://example.github.io/provo/?lang=sq");
  assert.equal(pageAddress(page, { lang: "sq", mode: "sell" }), "https://example.github.io/provo/?lang=sq&mode=sell");
  assert.equal(pageAddress(page, { lang: "sq", mode: undefined }), "https://example.github.io/provo/?lang=sq");
});

test("the address selects the path", () => {
  assert.equal(readMode("?mode=sell"), "sell");
  assert.equal(readMode("?lang=sq&mode=buy"), "buy");
  assert.equal(readMode("?lang=sq"), null);
  assert.equal(readMode("?mode=other"), null);
});

test("the report is after the # so that no server receives it", () => {
  const url = new URL(reportAddress(page, "sq", "1.mac.abc.alpha-p"));
  assert.equal(url.hash, "#r=1.mac.abc.alpha-p");
  assert.equal(url.search, "?lang=sq");
});

test("the short address is easy to type", () => {
  assert.equal(shortAddress(page), "example.github.io/provo");
});
