import { test } from "node:test";
import assert from "node:assert/strict";
import { ERASE_STEPS, STEPS, firstOpenStep, nextStep, openStep, skippedSteps } from "../js/sell-path.js";

test("each step after the stop screen needs a yes", () => {
  const after = STEPS.slice(STEPS.indexOf("stop") + 1);
  assert.ok(after.includes("erase"));
  for (const step of after) {
    for (const marks of [{}, { stop: "no" }, { backup: "done" }]) assert.equal(openStep(step, marks), "stop", step);
    assert.equal(openStep(step, { stop: "yes" }), step);
  }
});

test("the steps before the stop screen are open", () => {
  for (const step of STEPS.slice(0, STEPS.indexOf("stop") + 1)) assert.equal(openStep(step, {}), step);
});

test("the second device asks about the backup before the erase", () => {
  assert.equal(ERASE_STEPS[0], "stop");
  assert.equal(openStep("erase", {}), "stop");
});

test("the seller makes the report before the erase", () => {
  assert.ok(STEPS.indexOf("report") < STEPS.indexOf("erase"));
});

test("the path continues at the first step with no answer", () => {
  assert.equal(firstOpenStep(STEPS, {}), "report");
  assert.equal(firstOpenStep(STEPS, { report: "skip", backup: "done" }), "move");
  assert.equal(firstOpenStep(STEPS, { report: "skip", backup: "done", move: "done", stop: "no" }), "stop");
  assert.equal(nextStep(STEPS, "stop"), "accounts");
  assert.equal(nextStep(STEPS, "final"), null);
});

test("a skipped step stays in the warning", () => {
  assert.deepEqual(skippedSteps({ backup: "done", move: "skip", accounts: "done" }), ["move", "sim"]);
});
