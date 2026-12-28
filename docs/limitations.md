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

## The report

- It shows what the buyer selected. The page does not check the answers.
- Any person can write a report address with different results. It is a note and
  not a proof.

## Tested browsers

The full path passes in Chrome on macOS, with a simulated phone, camera, and
microphone.
Safari, Firefox, and real phones still need a test.
If you do one, open an issue with the model, the browser, and the result.
