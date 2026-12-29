import { h } from "./dom.js";

// The parts that the buying path and the selling path share.

export const heading = (text) => h("h1", { tabindex: "-1" }, text);
export const stepList = (list) => h("ol", {}, list.map((text) => h("li", {}, text)));
export const backButton = (t) => h("button", { class: "quiet", onclick: () => history.back() }, t("app.back"));

// Load the QR library only when a screen needs it.
export function qrBox(text, label, t) {
  const box = h("div");
  import("./qr.js").then(
    ({ drawQr }) => box.append(drawQr(text, label)),
    () => box.append(h("p", { role: "alert" }, t("app.loadError"))),
  );
  return box;
}

// One step of a guided path.
// `parts` has one class name for each step, for the strip at the top.
// `answers` is a list of { text, look, onclick }.
export function guideScreen({ t, parts, index, progress, title, body, answers }) {
  const drawnAt = performance.now();
  let answered = false;
  // A double tap must not answer the subsequent step or answer this one twice.
  const once = (action) => () => {
    if (answered || performance.now() - drawnAt < 400) return;
    answered = true;
    action();
  };
  return [
    h(
      "div",
      { class: "strip", "aria-hidden": "true" },
      parts.map((part, i) => h("span", { class: i === index ? "now" : part })),
    ),
    h("div", { class: "top" }, h("span", { class: "soft" }, progress), backButton(t)),
    heading(title),
    ...body.filter(Boolean),
    h(
      "div",
      { class: "answers", role: "group", "aria-label": title },
      answers.map(({ text, look, onclick }) => h("button", { class: look, onclick: once(onclick) }, text)),
    ),
  ];
}
