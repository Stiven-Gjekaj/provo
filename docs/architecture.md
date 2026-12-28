<div align="center">
  <a href="../README.md"><img src="../assets/wordmark.svg" alt="Provo" width="420"></a>
</div>

# Architecture

The page is plain HTML, CSS, and JavaScript modules.
There is no framework and no build step, so the files in the repository are the
files that the browser gets.
[design.md](design.md) gives the reasons for this.

## The path of a check

```
index.html
  -> js/app.js        selects the language and draws one screen at a time
  -> js/device.js     reads the platform and the abilities of the browser
  -> tests/index.js   gives the tests; the page hides those that cannot operate
  -> tests/<id>.js    draws one test and stops it when the buyer leaves
  -> js/results.js    keeps each Pass, Fail, or Skip
  -> manual/index.js  gives the checks to do by hand
  -> js/report.js     makes the text and the address of the report
```

`js/app.js` puts the name of the current step into the history of the browser.
Thus the back button of a phone goes to the check before, and a reload shows the
same check.

## A test

Each test is one object with three parts:

| Part | Purpose |
| ---- | ------- |
| `id` | The name in the language files and in the report address |
| `supported(device)` | Returns `false` when the browser cannot do the test |
| `start(area, { t, device })` | Draws the test and returns a function that stops it |

The page calls the stop function when the buyer answers, goes back, changes the
language, or closes the page.
The camera and microphone tests stop their streams there.

[CONTRIBUTING.md](../CONTRIBUTING.md#add-a-test) has a full example.

## The languages

`?lang=` in the address selects the language.
Without it, the page uses the languages of the browser, and then English.
The page loads English and one other file at most.
A text that a language does not have comes from English.

## The results

The results stay in the session storage of the tab.
A reload keeps them, and the browser removes them with the tab.
If the browser blocks the storage, the results stay in memory only.

## The report address

The QR code of the report holds the page address and the results:

```
https://stiven-gjekaj.github.io/provo/?lang=en#r=1.android.hugnv.screen-p_touch-f
```

The part after `#r=` has four fields, with a dot between them:

| Field | Example | Meaning |
| ----- | ------- | ------- |
| Format | `1` | The version of this format |
| Platform | `android` | `ios`, `android`, `windows`, `mac`, or `other` |
| Time | `hugnv` | Minutes since 1 January 1970 UTC, in base 36 |
| Marks | `screen-p_touch-f` | One mark for each check |

The marks are `p` for pass, `f` for fail, `s` for skip, and `u` for not
supported.
A check with no mark is not done.

A browser does not send the part after the `#` to a server.
The page ignores each name and mark that it does not know.

## The limits that the code enforces

- The Content Security Policy in `index.html` permits connections only to the
  host of the page.
- `spec/size.test.js` fails if all files of the page reach 200 KB.
- `spec/lang.test.js` fails if a language has a missing key, or if an English
  text contains the word "good".
- `spec/checks.test.js` fails if a test has no texts, or if a manual check has no
  steps for a platform.
