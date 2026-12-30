<div align="center">

![Provo](assets/wordmark.svg)

### Check a used phone or laptop before you buy it, or prepare yours for sale

_Two guided paths in the browser, one for the buyer and one for the seller._

[![CI](https://img.shields.io/github/actions/workflow/status/Stiven-Gjekaj/provo/ci.yml?branch=main&style=for-the-badge&label=ci&labelColor=ffd21f&logo=githubactions&logoColor=11181f)](https://github.com/Stiven-Gjekaj/provo/actions/workflows/ci.yml)
![JavaScript](https://img.shields.io/badge/javascript-ffd21f?style=for-the-badge&logo=javascript&logoColor=11181f)
![No build step](https://img.shields.io/badge/no_build_step-ffdd57?style=for-the-badge&logoColor=11181f)
![Under 200 KB](https://img.shields.io/badge/under_200_kb-ffe785?style=for-the-badge&logoColor=11181f)
![English and Albanian](https://img.shields.io/badge/english_%7C_shqip-fff0b0?style=for-the-badge&logoColor=11181f)
[![MIT licence](https://img.shields.io/badge/mit_licence-fff6cc?style=for-the-badge&logoColor=11181f)](LICENSE)

<p align="center">
  <a href="https://stiven-gjekaj.github.io/provo/"><b>Open the page</b></a> |
  <a href="#what-it-checks"><b>What it checks</b></a> |
  <a href="#use-it"><b>Use it</b></a> |
  <a href="#sell-a-device"><b>Sell a device</b></a> |
  <a href="#privacy"><b>Privacy</b></a> |
  <a href="#project-structure"><b>Structure</b></a> |
  <a href="CONTRIBUTING.md"><b>Contribute</b></a>
</p>

</div>

---

> [!NOTE]
> **Tested in Chrome on macOS**, with a simulated phone, camera, and
> microphone. Safari, Firefox, and real phones still need a test.
> No test erased a real device.
> [docs/limitations.md](docs/limitations.md) says what each check cannot find.

---

## Overview

**Provo** is a free web page that helps you check a used phone or laptop while
the seller waits.
"Provo" is Albanian for "try it".

The page shows one check on each screen.
You select Pass, Fail, or Skip.
At the end you get a short report that you can keep.

The report shows only which checks passed, failed, or did not happen.
It gives no opinion about the device.

The page also has a path for the seller.
It gives the steps to back up, remove the accounts, and erase the device in a
safe order.

<table>
<tr>
<td width="33%" valign="top"><img src="docs/images/qr.png" alt="The QR code that opens the page on the used device"></td>
<td width="33%" valign="top"><img src="docs/images/battery.png" alt="The battery health check, with steps for Android"></td>
<td width="33%" valign="top"><img src="docs/images/report.png" alt="The report, with failed, passed, and skipped checks"></td>
</tr>
<tr>
<td align="center">Open it on the used device</td>
<td align="center">Follow the steps</td>
<td align="center">Keep the report</td>
</tr>
</table>

---

## What it checks

**In the page**

| Test | What you do |
| ---- | ----------- |
| **Screen** | Look for dead pixels and lines on six full-screen colors |
| **Touch** | Move a finger until each square has a color |
| **Keyboard** | Press each key and see it light up |
| **Speakers** | Play a sound on the left, on the right, and on both sides |
| **Microphone** | Speak and look at the live level |
| **Cameras** | Look at the live picture of each camera |

The page hides a test that the device or the browser does not support, and the
report says so.

**By hand**

A web page cannot test these things, so it tells you where to look on iPhone,
Android, Windows, and Mac:

- **Battery health**
- **Charging**
- **Water damage**
- **Account lock**

---

## Use it

1. Open **[stiven-gjekaj.github.io/provo](https://stiven-gjekaj.github.io/provo/)**
   on your own phone, and select **I am buying**.
2. Select **Check another device**. The page shows a QR code.
3. Scan the code with the used phone. On a laptop, type the short address.
4. Do each check on the used device.
5. Scan the QR code of the report with your own phone, or copy or save the
   report.

If there is no Wi-Fi, share the internet of your phone.

---

## Sell a device

Open the page on the device that you sell, and select **I am selling**.

1. Make a test report for the buyer.
2. Back up, then open one photo and one file from the backup.
3. Move what a backup can miss: two-factor codes, bank apps, and chats.
4. Answer the question "Does your backup work?".
   The page shows no later step before you answer Yes.
5. Remove the accounts, then the SIM and the memory card.
6. Scan a QR code with a second phone, because the erase closes the page.
7. Erase the device, and check that it asks for no old account.

The steps come from the support pages of Apple, Google, Samsung, Microsoft, and
WhatsApp.
Each screen links them, and shows the system version and the date of the last
check.
The page never erases anything, and it never asks for a password or a code.

These addresses open a path directly:

| Address | Opens |
| ------- | ----- |
| `?mode=buy` | The path of the buyer |
| `?mode=sell` | The path of the seller |
| `?lang=sq&mode=sell` | The path of the seller in Albanian |

---

## Privacy

- **There is no server, no account, and no tracking.** GitHub Pages serves the
  files.
- **Sound and pictures stay on the device.** The page does not record or save
  them.
- **The progress of a seller stays on the device**, also after the tab closes.
  "Clear the progress" removes it.
- **The page connects to no other host.** The Content Security Policy in
  `index.html` stops it.
- **The QR codes come from the page**, not from an outside service.
- **The report QR code keeps the results after the `#`.** A browser does not send
  that part of an address to a server.

---

## Project structure

| Area | Files | Lines | Responsibility |
| ---- | ----- | ----- | -------------- |
| **Tests** | `tests/` | 443 | One file for each test, and the list of them |
| **Selling steps** | `sell/` | 473 | One file for each device, and the list of them |
| **Languages** | `lang/` | 694 | One text file for each language |
| **Checks by hand** | `manual/` | 3 | The list. The steps are in the language files |
| **Page** | `js/`, `index.html` | 968 | The guided paths, the report, the QR code |
| **Style** | `css/` | 458 | The layout, light and dark |
| **Total** | **34 files** | **3039** | Not counting 433 lines of tests and the QR library |

| Document | Contents |
| -------- | -------- |
| [docs/architecture.md](docs/architecture.md) | How the code operates, and the format of the report address |
| [docs/design.md](docs/design.md) | The design and the reasons for it |
| [docs/limitations.md](docs/limitations.md) | What each check cannot find |

---

## Run it on your computer

You need Python 3 for the local server.
There is nothing to install and nothing to build.

```bash
npm start
```

Open http://localhost:8080.
A browser permits the camera and the microphone only on `localhost` or on an
`https` address.

---

## Testing

You need Node.js 22 or later.

```bash
npm test
```

46 tests across 14 files.
They examine the logic, the language files, the list of checks, the selling
steps, and the size of the page.
They do not open a browser, so do both paths in one before you send a change.

GitHub runs the same command on each push and each pull request.

---

## Deployment

GitHub Pages serves the root of the `main` branch.
A push to `main` updates the live page, and there is no build.

---

## Contributing

[CONTRIBUTING.md](CONTRIBUTING.md) shows how to add one test, one device, and
one language, with full examples.
Follow the [Code of Conduct](CODE_OF_CONDUCT.md), and read
[SUPPORT.md](SUPPORT.md) if you need help.
[AGENTS.md](AGENTS.md) sets the rules for commits and for writing.
The [changelog](CHANGELOG.md) records what changed.

---

## License

Released under the MIT licence.
See [LICENSE](LICENSE) for the full text, and [TERMS.md](TERMS.md) for the
project terms.

The QR codes use
[qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) by Kazuhiko
Arase, also under the MIT licence.

<div align="center">
<sub>Try it before you buy it. <a href="https://stiven-gjekaj.github.io/provo/">Open the page</a>.</sub>
</div>
