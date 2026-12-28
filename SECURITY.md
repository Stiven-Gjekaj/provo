<div align="center">
  <a href="README.md"><img src="assets/wordmark.svg" alt="Provo" width="420"></a>
</div>

# Security Policy

## Supported versions

Fixes go to the default branch, and the live page comes from it.
Older versions are not maintained.

## Reporting a vulnerability

Report security problems privately, and not through a public issue.
Email the maintainer at stivenagostingjekaj@gmail.com.

Include the steps to reproduce, the affected commit, and the impact as you
understand it.

## The threat model

**There is no server.**
The page is static files on GitHub Pages.
There is no upload endpoint, no database, no account, and no session.

**The page uses the camera and the microphone.**
The browser asks for permission first.
The picture goes to one video element, and the sound goes to one level bar.
The page stops both when the buyer leaves the test.
A way to send or keep that data is the highest severity problem of this
project.

**A report address can come from any person.**
The page reads the results after the `#`.
It accepts only names and marks that it knows, and it writes them as text.
Any person can write a report address with results of their choice, so a report
is a note for the buyer and not a proof.

**These are in scope:**

- Cross-site scripting through the address.
- Any code path that sends sound, pictures, or results off the device.
- A camera or a microphone that stays on after the test.
- A connection to a different host.

**These are out of scope:**

- A report address with false results. The page does not sign a report.
- A missing security header that has no exploit path. Say what the exploit is.
- Findings from an automated scanner with no working demonstration.
