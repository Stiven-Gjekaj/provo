import { h } from "./dom.js";

// Fill the full screen with one element. An iPhone cannot do this for an
// element, so the element then fills the page only.
export async function openOverlay(name, onClose) {
  const before = document.activeElement;
  const el = h("div", { class: `overlay ${name}`, tabindex: "-1" });
  let open = true;

  function close() {
    if (!open) return;
    open = false;
    document.removeEventListener("fullscreenchange", onChange);
    if (document.fullscreenElement === el) document.exitFullscreen().catch(() => {});
    el.remove();
    before?.focus();
    onClose();
  }
  function onChange() {
    if (!document.fullscreenElement) close();
  }

  document.body.append(el);
  el.focus();
  try {
    await el.requestFullscreen?.({ navigationUI: "hidden" });
  } catch {
    // The browser refused. The element fills the page.
  }
  document.addEventListener("fullscreenchange", onChange);
  return { el, close };
}
