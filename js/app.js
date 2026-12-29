import languages from "../lang/index.js";
import manual from "../manual/index.js";
import tests from "../tests/index.js";
import { pageAddress, readMode, reportAddress, shortAddress } from "./address.js";
import { PLATFORMS, readDevice } from "./device.js";
import { h } from "./dom.js";
import { chooseLanguage, loadTranslator } from "./i18n.js";
import { decodeReport, encodeReport, groupChecks, reportText } from "./report.js";
import { makeResults, openStorage } from "./results.js";
import { backButton, guideScreen, heading, qrBox, stepList } from "./screen.js";

const device = readDevice(window);
const results = makeResults(openStorage("sessionStorage"), "provo-results");
const main = document.querySelector("#screen");

// All checks, in the order of the report.
const checks = [
  ...tests.map(({ id }) => ({ id, kind: "tests" })),
  ...manual.map((id) => ({ id, kind: "manual" })),
];
// The checks that this device can show.
const supported = checks.filter(({ id, kind }) => kind === "manual" || findTest(id).supported(device));

let lang = chooseLanguage(location.search, navigator.languages);
let t;
let stopTest = null;

// The steps of the lock check erase the device. A seller does this check later,
// with the selling steps, so the report shows it as not done.
function readPath() {
  return results.data.seller ? supported.filter(({ id }) => id !== "lock") : supported;
}

function findTest(id) {
  return tests.find((item) => item.id === id);
}

// The history of the browser keeps the step, so the back button operates.
function go(step, values = { mode: "buy" }) {
  history.pushState({ step }, "", pageAddress(location.href, { lang, ...values }));
  draw();
}

// A step can load a file first. Only the last call shows its screen.
let turn = 0;
async function draw() {
  stopTest?.();
  stopTest = null;
  const mine = ++turn;
  let screen;
  try {
    screen = await drawStep();
  } catch (error) {
    console.error(error);
    screen = [heading(t("start.title")), h("p", { role: "alert" }, t("app.loadError"))];
  }
  if (mine !== turn) return;
  main.replaceChildren(...screen);
  document.title = `${main.querySelector("h1").textContent} | Provo`;
  window.scrollTo(0, 0);
  main.querySelector("h1").focus({ preventScroll: true });
}

function drawStep() {
  const shared = readShared();
  if (shared) return drawReport(shared, true);
  const mode = readMode(location.search);
  if (mode === "sell") return drawSelling();
  if (!mode && !history.state?.step) return drawStart();
  const step = history.state?.step ?? "home";
  if (step === "other") return drawOther();
  if (results.data.time) {
    if (step === "report") return drawReport(results.data, false);
    const index = readPath().findIndex(({ id }) => id === step);
    if (index >= 0) return drawCheck(index);
  }
  return drawHome();
}

// The first question.

function drawStart() {
  const button = (mode) => h("button", { onclick: () => go("home", { mode }) }, t(`start.${mode}`));
  return [
    heading(t("start.title")),
    h("p", {}, t("start.lead")),
    h("div", { class: "stack" }, button("buy"), button("sell")),
    h("p", { class: "soft" }, t("start.privacy")),
  ];
}

async function drawSelling() {
  const { drawSell } = await import("./sell.js");
  return drawSell({ t, lang, device, step: history.state?.step ?? "home", go, startCheck: () => startCheck(true) });
}

// The start of the buying path.

function startCheck(seller = false) {
  results.reset(device.platform, Date.now(), { seller });
  for (const check of checks) {
    if (!supported.includes(check)) results.mark(check.id, "unsupported");
  }
  go(readPath()[0].id);
}

function drawHome() {
  const path = readPath();
  const next = path.find(({ id }) => !results.data.marks[id]);
  const started = path.some(({ id }) => results.data.marks[id]);
  return [
    heading(t("app.title")),
    h("p", {}, t("home.lead")),
    h(
      "div",
      { class: "stack" },
      started && next ? h("button", { class: "action", onclick: () => go(next.id) }, t("home.continue")) : null,
      h("button", { class: started && next ? "" : "action", onclick: () => startCheck() }, t("home.here")),
      h("button", { onclick: () => go("other") }, t("home.other")),
    ),
    h("p", { class: "soft" }, t("home.otherHint")),
    h("h2", {}, t("home.before")),
    h("ul", {}, t("home.tips").map((text) => h("li", {}, text))),
    h("p", { class: "soft" }, t("app.privacy")),
  ];
}

// The code for a different device.

function drawOther() {
  return [
    h("div", { class: "top" }, backButton(t)),
    heading(t("other.title")),
    h("p", {}, t("other.scan")),
    qrBox(pageAddress(location.href, { lang, mode: "buy" }), t("other.qrLabel"), t),
    h("p", {}, t("other.type")),
    h("p", { class: "address" }, shortAddress(location.href)),
    h("h2", {}, t("other.wifiTitle")),
    h("p", {}, t("other.wifi")),
  ];
}

// One check.

function drawCheck(index) {
  const path = readPath();
  const { id, kind } = path[index];
  const mark = results.data.marks[id];
  const answer = (value) => {
    results.mark(id, value);
    go(path[index + 1]?.id ?? "report");
  };
  const area = h("div", { class: "area" });
  const screen = guideScreen({
    t,
    index,
    parts: path.map((check) => results.data.marks[check.id] ?? ""),
    progress: t("step.progress", { n: index + 1, total: path.length }),
    title: t(`${kind}.${id}.title`),
    body: [
      ...(kind === "tests"
        ? [h("p", {}, t(`tests.${id}.how`)), h("p", {}, t(`tests.${id}.look`))]
        : [h("p", { class: "soft" }, t("manual.note"))]),
      area,
      mark ? h("p", { class: "soft" }, t("step.selected", { mark: t(`step.${mark}`) })) : null,
    ],
    answers: ["pass", "fail", "skip"].map((value) => ({
      text: t(`step.${value}`),
      look: value,
      onclick: () => answer(value),
    })),
  });
  if (kind === "tests") stopTest = findTest(id).start(area, { t, device });
  else drawManual(area, id);
  return screen;
}

function drawManual(area, id) {
  const { platform } = results.data;
  const choose = (value) => {
    results.setPlatform(value);
    drawManual(area, id);
    area.querySelector('[aria-pressed="true"]').focus();
  };
  area.replaceChildren(
    h("p", {}, t("manual.choose")),
    h(
      "div",
      { class: "row" },
      PLATFORMS.map((value) =>
        h("button", { "aria-pressed": String(value === platform), onclick: () => choose(value) }, t(`platforms.${value}`)),
      ),
    ),
    PLATFORMS.includes(platform) ? stepList(t(`manual.${id}.steps.${platform}`)) : h("p", {}, t("manual.chooseFirst")),
  );
}

// The report.

function readShared() {
  if (!location.hash.startsWith("#r=")) return null;
  return decodeReport(
    location.hash.slice(3),
    checks.map(({ id }) => id),
    PLATFORMS,
  );
}

function drawReport(data, shared) {
  const status = h("p", { role: "status" });
  const text = reportText(data, checks, t, lang);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = t("report.copied");
    } catch {
      status.textContent = t("report.copyError");
    }
  };
  return [
    shared ? null : h("div", { class: "top" }, backButton(t)),
    heading(t("report.title")),
    shared ? h("p", {}, t("report.shared")) : null,
    h(
      "section",
      { class: "report" },
      h("div", {}, `${t("report.device")}: ${t(`platforms.${data.platform}`)}`),
      h("div", {}, `${t("report.time")}: ${new Date(data.time).toLocaleString(lang)}`),
      groupChecks(data.marks, checks).map(({ group, checks: found }) => [
        h("h2", { class: group }, t(`report.groups.${group}`)),
        h(
          "ul",
          {},
          found.map(({ id, kind }) =>
            h(
              "li",
              {},
              t(`${kind}.${id}.title`),
              group === "unsupported" ? h("div", { class: "soft" }, t(`${kind}.${id}.unsupported`)) : null,
            ),
          ),
        ),
      ]).flat(),
      h("p", { class: "soft" }, t("report.limit")),
    ),
    h(
      "div",
      { class: "row" },
      h("button", { class: "action", onclick: copy }, t("report.copy")),
      h("button", { onclick: () => saveText(text, `${t("report.file")}.txt`) }, t("report.save")),
    ),
    status,
    ...(shared
      ? []
      : [
          h("h2", {}, t("report.take")),
          h("p", {}, t("report.scan")),
          qrBox(reportAddress(location.href, lang, encodeReport(data)), t("report.qrLabel"), t),
        ]),
    data.seller
      ? h(
          "div",
          { class: "warning" },
          h("p", {}, t("report.seller")),
          h("button", { class: "action", onclick: () => go("report", { mode: "sell" }) }, t("report.return")),
        )
      : h("p", {}, h("button", { onclick: () => go("home") }, t("report.again"))),
  ].filter(Boolean);
}

function saveText(text, name) {
  const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
  h("a", { href: url, download: name }).click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

// The language.

async function setLanguage(code) {
  t = await loadTranslator(code);
  lang = code;
  document.documentElement.lang = code;
  const url = new URL(location.href);
  url.searchParams.set("lang", code);
  history.replaceState(history.state, "", url);
  const select = h(
    "select",
    { "aria-label": t("app.language"), onchange: (event) => setLanguage(event.target.value) },
    languages.map(({ code: value, name }) => h("option", { value, selected: value === code }, name)),
  );
  document.querySelector("#language").replaceChildren(select);
  draw();
}

window.addEventListener("popstate", draw);
window.addEventListener("pagehide", () => stopTest?.());
setLanguage(lang).catch(() => {
  main.replaceChildren(h("p", { role: "alert" }, "The page did not load fully. Load it again. / Faqja nuk u ngarkua plotësisht. Ngarkoje përsëri."));
});
