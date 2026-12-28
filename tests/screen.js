import { h } from "../js/dom.js";
import { openOverlay } from "../js/overlay.js";

const COLORS = ["#000", "#fff", "#f00", "#0f0", "#00f", "#808080"];

export default {
  id: "screen",
  supported: () => true,

  start(area, { t }) {
    let overlay = null;

    async function run() {
      button.disabled = true;
      overlay = await openOverlay("colors", () => {
        button.disabled = false;
        button.textContent = t("step.again");
      });
      let index = 0;
      const { el, close } = overlay;
      const hint = h("p", { class: "overlay-hint", role: "status" });
      const show = () => {
        el.style.background = COLORS[index];
        hint.textContent = t("tests.screen.hint", { n: index + 1, total: COLORS.length });
        // The text hides a part of the screen, so only the first color has it.
        hint.classList.toggle("only-read", index > 0);
      };
      const next = () => {
        index += 1;
        if (index < COLORS.length) show();
        else close();
      };
      el.append(hint);
      el.addEventListener("click", next);
      el.addEventListener("keydown", (event) => {
        event.preventDefault();
        if (event.key === "Escape") close();
        else if (!event.repeat) next();
      });
      show();
    }

    const button = h("button", { class: "action", onclick: run }, t("step.start"));
    area.append(button);
    return () => overlay?.close();
  },
};
