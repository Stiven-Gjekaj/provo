<div align="center">
  <a href="README.md"><img src="assets/wordmark.svg" alt="Provo" width="420"></a>
</div>

# Contributing to Provo

Read the [rules of the ZeroWarnings organization](https://github.com/ZeroWarnings/.github/blob/main/CONTRIBUTING.md) first.
They apply to this repository too.

Contributions of all kinds are welcome: a new test, a new language, a better
translation, a correction of the manual steps, and a report from a real device.

- [Add a test](#add-a-test)
- [Add a device to the selling path](#add-a-device-to-the-selling-path)
- [Add a language](#add-a-language)
- [Send your change](#send-your-change)

Before you start a large change, open an issue to agree on the approach.
[AGENTS.md](AGENTS.md) sets the rules for commits and for writing.

## Development setup

You need Python 3 for the local server and Node.js 22 or later for the tests.
There is nothing to install and nothing to build.

    git clone https://github.com/ZeroWarnings/provo
    cd provo
    npm start

Open http://localhost:8080. Run the automated tests with `npm test`.

## Rules

- Never say that a device is "good". Say only which checks passed.
- Do not send data to a server. Do not save sound or pictures.
- Never ask for a password or a code. Take each selling step from an official page.
- Keep all files of the page together below 200 KB. `npm test` checks this.
- Write short, simple sentences. Many buyers read them outdoors and in a hurry.
- Hide a test only when the browser cannot do it. If a part is missing, show the
  test, because a missing part can be a fault.

## Add a test

This example adds a vibration test. It needs one new file, one changed index,
one line in `index.html`, and the texts for each language.

### 1. Make `tests/vibration.js`

```js
import { h } from "../js/dom.js";

export default {
  // Use only small letters and digits. The report address contains this name.
  id: "vibration",

  // Return false when the device or the browser cannot do the test.
  // The page then hides the test and gives the reason in the report.
  supported: (device) => device.handheld && "vibrate" in navigator,

  // Put the test into `area`. The page adds the title, the instructions, and
  // the Pass, Fail, and Skip buttons.
  start(area, { t }) {
    const button = h(
      "button",
      { class: "action", onclick: () => navigator.vibrate([400, 200, 400]) },
      t("tests.vibration.start"),
    );
    area.append(button);

    // The page calls this function when the buyer leaves the test. Stop all
    // sounds, streams, timers, and listeners here.
    return () => navigator.vibrate(0);
  },
};
```

`supported` and `start` receive this information about the device:

| Name | Value |
| --- | --- |
| `device.platform` | `"ios"`, `"android"`, `"windows"`, `"mac"`, or `"other"` |
| `device.handheld` | `true` on a phone or a tablet |
| `device.touch` | `true` if the browser reports a touch screen |
| `device.media` | `true` if the browser can use cameras and microphones |
| `device.audio` | `true` if the browser can make sounds |

`start` receives it as `start(area, { t, device })`.

These helpers are available:

- `js/overlay.js` fills the full screen. See `tests/screen.js`.
- `js/media.js` starts and stops a camera or a microphone. See `tests/cameras.js`.

### 2. Add the test to `tests/index.js`

The order of the list is the order of the guided path.

```js
import screen from "./screen.js";
import touch from "./touch.js";
import keyboard from "./keyboard.js";
import speakers from "./speakers.js";
import microphone from "./microphone.js";
import cameras from "./cameras.js";
import vibration from "./vibration.js";

export default [screen, touch, keyboard, speakers, microphone, cameras, vibration];
```

Add one line below the other `modulepreload` lines in `index.html`. The browser
then loads the file early, and the first screen comes sooner.

```html
<link rel="modulepreload" href="tests/vibration.js" />
```

### 3. Add the texts to each language file

Put this part inside `"tests"` in `lang/en.json`. Each test needs `title`, `how`,
`look`, and `unsupported`. Other keys are for your test only.

```json
"vibration": {
  "title": "Vibration",
  "how": "Hold the phone in your hand and start the vibration.",
  "look": "Feel for two equal pulses. Listen for a rattle.",
  "unsupported": "This device or browser cannot start the vibration.",
  "start": "Start the vibration"
}
```

Put the same keys inside `"tests"` in `lang/sq.json`:

```json
"vibration": {
  "title": "Dridhja",
  "how": "Mbaje telefonin në dorë dhe fillo dridhjen.",
  "look": "Duhet të ndiesh dy dridhje të barabarta. Dëgjo nëse diçka kërcet.",
  "unsupported": "Kjo pajisje ose ky shfletues nuk mund ta fillojë dridhjen.",
  "start": "Fillo dridhjen"
}
```

If you do not know a language, write the English text there and say so in the
pull request.

### 4. Examine your work

1. Run `npm test`. It finds a missing text or a file that is not in the index.
2. Do the test in a browser on a real device.
3. Leave the test while it operates. Make sure that everything stops.

## Add a device to the selling path

This example adds a Chromebook. It needs one new file, one new line in the
index, and one name in each language file.

Take each step from the official support page of the maker. Do not write steps
from memory. A wrong step can lose the data of a person.

### 1. Make `sell/chromebook.js`

```js
const RESET = ["Google: Reset your Chromebook to factory settings", "https://support.google.com/chromebook/answer/183084"];

export default {
  // The name of the file, without ".js".
  id: "chromebook",

  // The oldest version that the official pages show. The page adds "or later".
  version: "ChromeOS",

  // The day when you read the official pages. Change it at each check.
  checked: "2026-12-29",

  // These five steps are necessary. You can also add "move", for data that a
  // backup of this device misses. The page shows it after `sell/apps.js`.
  // Each language has the same number of lines.
  steps: {
    backup: {
      sources: [RESET],
      en: ["Copy your files to Google Drive or to an external drive.", "Open one photo and one file from there on a different device."],
      sq: ["Kopjoji skedarët në Google Drive ose në një disk të jashtëm.", "Hap prej andej një foto dhe një skedar në një pajisje tjetër."],
    },
    accounts: {
      sources: [RESET],
      en: ["Is it a Chromebook of a company or a school? Contact its administrator. You cannot reset it.", "Sign out of the Chromebook."],
      sq: ["A është Chromebook i një kompanie ose shkolle? Kontakto administratorin. Nuk mund ta rivendosësh vetë.", "Dil nga llogaria në Chromebook."],
    },
    sim: {
      sources: [RESET],
      en: ["Take out the memory card and the external drives. The reset does not delete their files."],
      sq: ["Nxirri kartën e memories dhe disqet e jashtme. Rivendosja nuk i fshin skedarët e tyre."],
    },
    erase: {
      sources: [RESET],
      en: ["Press and hold Ctrl + Alt + Shift + R.", "Select Restart.", "Select Powerwash, then select Continue."],
      sq: ["Shtyp dhe mbaj Ctrl + Alt + Shift + R.", "Zgjidh Restart.", "Zgjidh Powerwash, pastaj zgjidh Continue."],
    },
    final: {
      sources: [RESET],
      en: ["The Chromebook must show its first setup screen.", "Do not sign in. The first account that signs in becomes the owner."],
      sq: ["Chromebook-u duhet të tregojë ekranin e parë të konfigurimit.", "Mos hyr me llogarinë tënde. Llogaria e parë që hyn bëhet pronare."],
    },
  },
};
```

### 2. Add the device to `sell/index.js`

```js
export const devices = {
  ios: () => import("./ios.js"),
  android: () => import("./android.js"),
  windows: () => import("./windows.js"),
  mac: () => import("./mac.js"),
  chromebook: () => import("./chromebook.js"),
};
```

If the maker has its own support host, add the host to `OFFICIAL` in
`spec/sell.test.js`.

### 3. Add the name to each language file

Put this line inside `"platforms"` in `lang/en.json` and `lang/sq.json`:

```json
"chromebook": "Chromebook",
```

### 4. Examine your work

1. Run `npm test`. It finds a missing step, a missing source, and a language with
   a different number of lines.
2. Open http://localhost:8080/?mode=sell and select the device.
3. Read each step again beside the official page. Do not erase your own device
   for this test.

## Add a language

This example adds German. It needs one new file, one changed line, and the steps
of the selling path.

### 1. Copy the English file

Use the two-letter code of the language as the file name.

```bash
cp lang/en.json lang/de.json
```

### 2. Translate the texts in `lang/de.json`

Translate the text on the right side. Do not change the key on the left side.
Keep the names in braces, for example `{n}`. You can move them in the sentence.

For example, this is the `"step"` part in English:

```json
"step": {
  "progress": "Check {n} of {total}",
  "pass": "Pass",
  "fail": "Fail",
  "skip": "Skip",
  "selected": "Selected before: {mark}",
  "start": "Start the test",
  "again": "Do the test again"
}
```

This is the same part in German:

```json
"step": {
  "progress": "Prüfung {n} von {total}",
  "pass": "Bestanden",
  "fail": "Nicht bestanden",
  "skip": "Überspringen",
  "selected": "Vorherige Auswahl: {mark}",
  "start": "Test starten",
  "again": "Test wiederholen"
}
```

Some texts name a button, for example `"select Fail"`. Use the same word that
your `"step"` part has. The names of menus, for example `Settings > Battery`, can
stay in English or use the words that the device shows in your language.

### 3. Add the language to `lang/index.js`

Write the name in the language itself, so its readers can find it.

```js
export default [
  { code: "en", name: "English" },
  { code: "sq", name: "Shqip" },
  { code: "de", name: "Deutsch" },
];
```

### 4. Add the selling steps

The files in `sell/` have the steps for each device, with one list for each
language. Add a `de` list below each `sq` list, with the same number of lines:

```js
en: ["Select Restart."],
sq: ["Zgjidh Restart."],
de: ["Wähle Restart."],
```

### 5. Examine your work

1. Run `npm test`. It finds missing keys and missing names in braces.
2. Open http://localhost:8080/?lang=de and do both full paths.
3. Make the window narrow, like a phone. Make sure that the text fits.

## Send your change

Make one change in each commit. Put a test and its texts in the same commit. Say
in the pull request on which devices and browsers you did the test.
