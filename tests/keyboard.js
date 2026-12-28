import { h } from "../js/dom.js";

const letters = (text) => [...text].map((letter) => [`Key${letter}`, letter]);
const digits = [..."1234567890"].map((digit) => [`Digit${digit}`, digit]);
const functions = Array.from({ length: 12 }, (_, i) => [`F${i + 1}`, `F${i + 1}`]);

// Each key has a code, a label, and a width.
function makeRows(mac) {
  const meta = mac ? "Cmd" : "Win";
  const alt = mac ? "Option" : "Alt";
  const last = mac
    ? [["ControlLeft", "Ctrl"], ["AltLeft", alt], ["MetaLeft", meta], ["Space", "", 5], ["MetaRight", meta], ["AltRight", alt]]
    : [["ControlLeft", "Ctrl"], ["MetaLeft", meta], ["AltLeft", alt], ["Space", "", 5], ["AltRight", alt], ["ControlRight", "Ctrl"]];
  return [
    [["Escape", "Esc"], ...functions],
    [["Backquote", "`"], ...digits, ["Minus", "-"], ["Equal", "="], ["Backspace", mac ? "Delete" : "Back", 2]],
    [["Tab", "Tab", 1.5], ...letters("QWERTYUIOP"), ["BracketLeft", "["], ["BracketRight", "]"], ["Backslash", "\\", 1.5]],
    [["CapsLock", "Caps", 1.8], ...letters("ASDFGHJKL"), ["Semicolon", ";"], ["Quote", "'"], ["Enter", "Enter", 2.2]],
    [["ShiftLeft", "Shift", 2.4], ...letters("ZXCVBNM"), ["Comma", ","], ["Period", "."], ["Slash", "/"], ["ShiftRight", "Shift", 2.6]],
    [...last, ["ArrowLeft", "\u2190"], ["ArrowUp", "\u2191"], ["ArrowDown", "\u2193"], ["ArrowRight", "\u2192"]],
  ];
}

// These keys move in the page. The first press is for the test. The second
// press does its usual work, so a person without a mouse can continue.
const MOVE_KEYS = ["Tab", "Enter", "Space"];

// The browser can send only the release of these keys.
const RELEASE_KEYS = ["CapsLock", "PrintScreen"];

export default {
  id: "keyboard",
  supported: (device) => !device.handheld,

  start(area, { t, device }) {
    const keys = new Map();
    const pressed = new Set();
    const board = h(
      "div",
      { class: "board", role: "img", "aria-label": t("tests.keyboard.board") },
      makeRows(device.platform === "mac").map((row) =>
        h("div", {}, row.map(([code, label, width = 1]) => {
          const key = h("span", {}, label);
          key.style.flexGrow = width;
          keys.set(code, key);
          return key;
        })),
      ),
    );
    const count = h("p", { role: "status" });
    const extra = h("div", { class: "board extra" });
    const extraTitle = h("p", { hidden: true }, t("tests.keyboard.extra"));
    const showCount = () => (count.textContent = t("tests.keyboard.count", { n: pressed.size }));

    function light(event) {
      const name = event.code || event.key;
      if (!name || pressed.has(name)) return;
      pressed.add(name);
      if (!keys.has(name)) {
        const key = h("span", {}, name);
        keys.set(name, key);
        extra.append(key);
        extraTitle.hidden = false;
      }
      const key = keys.get(name);
      // Show the letter that this keyboard has at this position.
      if (event.key?.length === 1 && event.key.trim()) key.textContent = event.key.toUpperCase();
      key.className = "found";
      showCount();
    }

    function onDown(event) {
      if (event.repeat) return;
      const again = pressed.has(event.code);
      light(event);
      const shortcut = event.ctrlKey || event.metaKey;
      if (!shortcut && !(again && MOVE_KEYS.includes(event.code))) event.preventDefault();
    }
    function onUp(event) {
      if (RELEASE_KEYS.includes(event.code)) light(event);
    }

    showCount();
    area.append(count, board, extraTitle, extra, h("p", { class: "soft" }, t("tests.keyboard.note")));
    window.addEventListener("keydown", onDown, true);
    window.addEventListener("keyup", onUp, true);
    return () => {
      window.removeEventListener("keydown", onDown, true);
      window.removeEventListener("keyup", onUp, true);
    };
  },
};
