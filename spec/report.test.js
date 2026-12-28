import { test } from "node:test";
import assert from "node:assert/strict";
import { decodeReport, encodeReport, groupChecks, reportText } from "../js/report.js";

const data = {
  platform: "android",
  time: 1700000040000,
  marks: { alpha: "pass", beta: "fail", gamma: "unsupported" },
};
const checks = ["alpha", "beta", "gamma", "delta"].map((id) => ({ id, kind: "tests" }));
const ids = checks.map(({ id }) => id);

test("a report is the same after the address", () => {
  assert.deepEqual(decodeReport(encodeReport(data), ids, ["android"]), data);
});

test("the address of a report needs no escape", () => {
  const text = encodeReport(data);
  assert.equal(encodeURIComponent(text), text);
});

test("refuse text that is not a report", () => {
  for (const text of [null, "", "1", "2.android.abc.alpha-p", "1.android.abc.", "1.android.abc.<b>-p", "1.android.abc.other-p"]) {
    assert.equal(decodeReport(text, ids, ["android"]), null);
  }
});

test("ignore unknown marks and platforms", () => {
  const report = decodeReport("1.toaster.abc.alpha-p_beta-constructor_beta-x", ids, ["android"]);
  assert.deepEqual(report.marks, { alpha: "pass" });
  assert.equal(report.platform, "other");
});

test("the groups show failed checks first and unfinished checks last", () => {
  const groups = groupChecks(data.marks, checks).map(({ group, checks: found }) => [group, found.map(({ id }) => id)]);
  assert.deepEqual(groups, [["fail", ["beta"]], ["pass", ["alpha"]], ["unsupported", ["gamma"]], ["none", ["delta"]]]);
});

test("the text gives the reason for a hidden test", () => {
  const text = reportText(data, checks, (key) => key, "en");
  assert.match(text, /- tests\.gamma\.title \(tests\.gamma\.unsupported\)/);
  assert.match(text, /report\.limit/);
});
