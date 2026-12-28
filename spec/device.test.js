import { test } from "node:test";
import assert from "node:assert/strict";
import { findPlatform, readDevice } from "../js/device.js";

const MAC = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)";

test("find the platform", () => {
  const cases = [
    ["Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)", 5, "ios"],
    [MAC, 5, "ios"],
    [MAC, 0, "mac"],
    ["Mozilla/5.0 (Linux; Android 15; K)", 5, "android"],
    ["Mozilla/5.0 (Windows NT 10.0; Win64; x64)", 10, "windows"],
    ["Mozilla/5.0 (X11; CrOS x86_64)", 0, "other"],
  ];
  for (const [userAgent, maxTouchPoints, platform] of cases) {
    assert.equal(findPlatform({ userAgent, maxTouchPoints }), platform);
  }
});

test("a browser without media devices has no media", () => {
  const device = readDevice({ navigator: { userAgent: MAC, maxTouchPoints: 0 } });
  assert.deepEqual(device, { platform: "mac", handheld: false, touch: false, media: false, audio: false });
});
