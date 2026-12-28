export const PLATFORMS = ["ios", "android", "windows", "mac"];

export function findPlatform(nav) {
  const ua = nav.userAgent ?? "";
  if (/iPhone|iPad|iPod/.test(ua)) return "ios";
  // An iPad says that it is a Mac. A Mac has no touch screen.
  if (/Macintosh/.test(ua)) return nav.maxTouchPoints > 1 ? "ios" : "mac";
  if (/Android/.test(ua)) return "android";
  if (/Windows/.test(ua)) return "windows";
  return "other";
}

// Tell the tests what the device and the browser can do.
export function readDevice(win) {
  const nav = win.navigator;
  const platform = findPlatform(nav);
  return {
    platform,
    handheld: platform === "ios" || platform === "android",
    touch: nav.maxTouchPoints > 0,
    media: typeof nav.mediaDevices?.getUserMedia === "function",
    audio: typeof win.AudioContext === "function",
  };
}
