import { apps, devices } from "../sell/index.js";
import { pageAddress } from "./address.js";
import { h } from "./dom.js";
import { makeResults, openStorage } from "./results.js";
import { backButton, guideScreen, heading, qrBox, stepList } from "./screen.js";
import { ERASE_STEPS, STEPS, firstOpenStep, nextStep, openStep, skippedSteps } from "./sell-path.js";

// The screens of the selling path. The page loads this file only for a seller.

const DEVICES = Object.keys(devices);

const STRIP = { done: "pass", yes: "pass", no: "fail", skip: "skip" };

// Keep each store here, so the progress stays when the browser blocks storage.
const stores = new Map();
function openStore(key, storage) {
  if (!stores.has(key)) stores.set(key, makeResults(openStorage(storage), key));
  return stores.get(key);
}

const load = async (get) => (await get()).default;

// `go(step, values)` opens a step at an address with these values.
// `startCheck()` starts the buying path for the test report.
export async function drawSell({ t, lang, device, step, go, startCheck }) {
  // The second device has the platform in its address and shows the erase only.
  // It forgets the answers with its tab, so the next sale asks them again.
  const asked = new URLSearchParams(location.search).get("erase");
  const second = DEVICES.includes(asked);
  const store = second ? openStore(`provo-erase-${asked}`, "sessionStorage") : openStore("provo-sell", "localStorage");
  const { marks } = store.data;
  const platform = second ? asked : store.data.platform;
  const path = second ? ERASE_STEPS : STEPS;
  const open = (next) => go(next, { mode: "sell", erase: second ? asked : null });
  const goHome = () => go("home", { mode: "sell" });

  if (step === "end") return drawEnd(t, goHome);
  if (!DEVICES.includes(platform) || (step === "home" && !second)) return drawHome({ t, device, store, open });

  const now = openStep(path.includes(step) ? step : firstOpenStep(path, marks), marks);
  const answer = (value) => {
    store.mark(now, value);
    // A new answer about the backup asks the stop question again.
    if (now === "backup") store.mark("stop", undefined);
    open(nextStep(path, now));
  };
  const button = (name, look, onclick) => ({ text: t(`sell.${name}`), look, onclick });
  const done = button("done", "action", () => answer("done"));
  const skip = button("skip", "", () => answer("skip"));
  const text = (key, values) => h("p", {}, t(`sell.${key}`, values));

  const file = await load(devices[platform]);
  const steps = (name) => drawSteps(file, name, t, lang);

  const screens = {
    report: () => ({
      body: [
        text("report.text"),
        // The page does not know each device, so it then trusts the seller.
        ...(platform === device.platform || !DEVICES.includes(device.platform)
          ? [text("report.here"), h("p", {}, h("button", { class: "action", onclick: startCheck }, t("sell.report.start")))]
          : [text("report.other"), qrBox(pageAddress(location.href, { lang, mode: "sell" }), t("other.qrLabel"), t)]),
      ],
      answers: [skip, done],
    }),
    backup: () => ({ body: steps("backup"), answers: [skip, done] }),
    move: async () => ({
      body: [...drawSteps(await load(apps), "move", t, lang), ...(file.steps.move ? steps("move") : [])],
      answers: [skip, done],
    }),
    stop: () => ({
      body: [
        marks.stop === "no" ? h("p", { class: "warning", role: "alert" }, t("sell.stop.no")) : null,
        text("stop.text"),
        text("stop.why"),
        !second && marks.report !== "done"
          ? h(
              "div",
              { class: "warning" },
              text("stop.report"),
              h("button", { onclick: () => open("report") }, t("sell.stop.reportButton")),
            )
          : null,
      ],
      answers: [
        button("no", "fail", () => {
          store.mark("stop", "no");
          open(second ? "stop" : "backup");
        }),
        button("yes", "pass", () => answer("yes")),
      ],
    }),
    accounts: () => ({ body: steps("accounts"), answers: [skip, done] }),
    sim: () => ({ body: steps("sim"), answers: [skip, done] }),
    handoff: () => ({
      body: [
        text("handoff.text"),
        qrBox(pageAddress(location.href, { lang, mode: "sell", erase: platform }), t("sell.handoff.qrLabel"), t),
        text("handoff.none"),
        h("p", { class: "soft" }, t("sell.handoff.privacy")),
      ],
      answers: [button("handoff.skip", "", () => answer("skip")), button("handoff.done", "action", () => answer("done"))],
    }),
    erase: () => {
      const skipped = second ? [] : skippedSteps(marks);
      return {
        body: [
          skipped.length > 0
            ? h(
                "div",
                { class: "warning" },
                text("erase.skipped"),
                h("ul", {}, skipped.map((name) => h("li", {}, t(`sell.${name}.title`)))),
              )
            : null,
          second ? h("p", { class: "warning" }, t("sell.erase.second")) : null,
          text("trade"),
          ...steps("erase"),
          ...(second ? [] : [h("h2", {}, t("sell.erase.next")), text("erase.read"), ...steps("final")]),
        ],
        answers: [button("erase.done", "action", () => answer("done"))],
      };
    },
    final: () => ({
      body: steps("final"),
      answers: [
        button("final.done", "action", () => {
          store.clear();
          open("end");
        }),
      ],
    }),
  };

  const { body, answers } = await screens[now]();
  return guideScreen({
    t,
    index: path.indexOf(now),
    parts: path.map((name) => STRIP[marks[name]] ?? ""),
    progress: t("sell.progress", { n: path.indexOf(now) + 1, total: path.length, device: t(`platforms.${platform}`) }),
    title: t(`sell.${now}.title`),
    body,
    answers,
  });
}

// The steps of one file, with their sources and the date of the last check.
function drawSteps(file, name, t, lang) {
  const { sources, ...texts } = file.steps[name];
  // Some browsers do not know the names of the months in each language.
  const date = file.checked;
  return [
    stepList(texts[lang] ?? texts.en),
    h(
      "div",
      { class: "soft sources" },
      h("p", {}, file.version ? t("sell.checked", { version: file.version, date }) : t("sell.checkedApps", { date })),
      h(
        "ul",
        {},
        sources.map(([title, url]) => h("li", {}, h("a", { href: url, target: "_blank", rel: "noopener" }, title))),
      ),
    ),
  ];
}

function drawHome({ t, device, store, open }) {
  const { platform, marks } = store.data;
  const choose = (value) => {
    store.reset(value, Date.now());
    open(STEPS[0]);
  };
  const clear = () => {
    store.clear();
    open("home");
  };
  return [
    heading(t("sell.home.title")),
    h("p", {}, t("sell.home.lead")),
    ...(DEVICES.includes(platform)
      ? [
          h("p", {}, t("sell.home.started", { device: t(`platforms.${platform}`) })),
          h(
            "div",
            { class: "stack" },
            h("button", { class: "action", onclick: () => open(firstOpenStep(STEPS, marks)) }, t("sell.home.continue")),
            h("button", { onclick: clear }, t("sell.home.clear")),
          ),
        ]
      : [
          h("h2", {}, t("sell.home.choose")),
          h(
            "div",
            { class: "stack" },
            DEVICES.map((value) =>
              h("button", { class: value === device.platform ? "action" : "", onclick: () => choose(value) }, t(`platforms.${value}`)),
            ),
          ),
        ]),
    h("h2", {}, t("home.before")),
    h("ul", {}, [t("sell.trade"), ...t("sell.home.tips")].map((text) => h("li", {}, text))),
    h("p", { class: "soft" }, t("sell.home.privacy")),
  ];
}

function drawEnd(t, goHome) {
  return [
    h("div", { class: "top" }, backButton(t)),
    heading(t("sell.end.title")),
    h("p", {}, t("sell.end.text")),
    h("p", {}, t("sell.end.report")),
    h("p", {}, h("button", { onclick: goHome }, t("sell.end.again"))),
  ];
}
