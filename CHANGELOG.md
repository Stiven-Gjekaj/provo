<div align="center">
  <a href="README.md"><img src="assets/wordmark.svg" alt="Provo" width="420"></a>
</div>

# Changelog

All notable changes to Provo are recorded here.
The format is based on Keep a Changelog (https://keepachangelog.com).

A commit carries no version prefix and changes no version.
A version moves only when something is released.

## Unreleased

### The path for the seller

**Added**

- **A first question**: "I am buying" or "I am selling". `?mode=buy` and
  `?mode=sell` open a path directly.
- **Selling steps** for iPhone and iPad, Android, Windows, and Mac, with links
  to the official pages, the system version, and the date of the last check.
- **A stop screen** that hides the later steps until the backup works.
- **A QR code** that opens the last steps on a second phone.
- **A test report** that the seller makes before the erase.

**Changed**

- The report says that "a person" selected the results, because a seller can
  also make it.

### The first version

A page that checks a used phone or laptop before a person buys it.

**Added**

- **Six tests**: screen, touch, keyboard, speakers, microphone, and cameras.
- **Four checks by hand**: battery health, charging, water damage, and account
  lock, with steps for iPhone, Android, Windows, and Mac.
- **A report** that the buyer copies, saves, or scans with their own phone.
- **"Check another device"**, with a QR code of the page address and the short
  address in large text.
- **English and Albanian.**
- **29 automated tests**, one of which keeps the page below 200 KB.
