import { test } from "node:test";
import assert from "node:assert/strict";
import { languageAddress, reportAddress, shortAddress } from "../js/address.js";

const page = "https://example.github.io/provo/index.html?lang=en&x=1#r=old";

test("the address for the QR code has the language only", () => {
  assert.equal(languageAddress(page, "sq"), "https://example.github.io/provo/?lang=sq");
});

test("the report is after the # so that no server receives it", () => {
  const url = new URL(reportAddress(page, "sq", "1.mac.abc.alpha-p"));
  assert.equal(url.hash, "#r=1.mac.abc.alpha-p");
  assert.equal(url.search, "?lang=sq");
});

test("the short address is easy to type", () => {
  assert.equal(shortAddress(page), "example.github.io/provo");
});
