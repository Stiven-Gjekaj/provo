<div align="center">
  <a href="../README.md"><img src="../assets/wordmark.svg" alt="Provo" width="420"></a>
</div>

# Limitations

A web page sees only what the browser permits.
This list says what each check cannot find.

## The tests

| Test | What it cannot find or do |
| ---- | ------------------------- |
| **Screen** | The buyer finds the dead pixels, not the page. On an iPhone, the bars of the browser can stay on the screen. |
| **Touch** | It uses squares of about 48 pixels, so a smaller dead area can stay hidden. It does not test pressure or a pen. |
| **Keyboard** | The browser cannot see Fn and some media keys. The picture shows a common layout, so some keys can have a different position. |
| **Speakers** | The buyer listens. The page cannot measure the sound. |
| **Microphone** | The bar shows the level only. The page does not play the voice back, because it records nothing. It uses the microphone that the browser selects. |
| **Cameras** | Some browsers do not list each lens of a phone. The page does not test the flash or the quality of a photo. |

## When a test is hidden

| Test | The page hides it when |
| ---- | ---------------------- |
| **Touch** | The browser reports no touch screen |
| **Keyboard** | The device is a phone or a tablet, also with an external keyboard |
| **Speakers** | The browser has no Web Audio |
| **Microphone** | The browser has no media access or no Web Audio |
| **Cameras** | The browser has no media access |

The report lists each hidden test with the reason.

If the browser can use a camera but finds none, the test stays.
A missing camera can be a fault, and a hidden test would hide it.

## The checks by hand

- The names of menus change between versions and between makers.
- The page gives most menu names in English, also in the Albanian text.
- If you find no sign of water, water damage is still possible.

## The selling path

- No test erased a real device. The erase, the sign-out, and the welcome screen
  come from the support pages of the makers.
- The page cannot see if a backup works or if an erase is complete. The seller
  gives the answers.
- The steps can be old. Each screen shows the date of the last check and links
  the official pages.
- Android has steps for Google and Samsung. For a phone of a different maker,
  the page sends the seller to the support page of that maker.
- The advice about bank apps, and about chat apps other than WhatsApp, is
  general. It does not come from an official page.
- A test report of a seller shows the account lock as not done. The buyer must
  do that check.
- The Albanian text needs a check by a second reader.

## The report

- It shows what a person selected. The page does not check the answers.
- Any person can write a report address with different results. It is a note and
  not a proof.

## Tested browsers

Both paths pass in Chrome on macOS, in English and Albanian, with a simulated phone, camera, and
microphone.
Safari, Firefox, and real phones still need a test.
If you do one, open an issue with the model, the browser, and the result.
