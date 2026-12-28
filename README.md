# Provo

Provo is a free web page that checks a used phone or laptop before you buy it.
"Provo" is Albanian for "try it".

The page guides you through one check on each screen. You select Pass, Fail, or
Skip. It takes about five minutes.

- **Tests in the page:** screen, touch, keyboard, speakers, microphone, and cameras.
- **Checks by hand:** battery health, account lock, charging, and water damage.
  The page tells you where to look on iPhone, Android, Windows, and Mac.
- **Report:** copy it, save it, or scan its QR code to open it on your own phone.

The report shows which checks passed. It gives no opinion about the device.

## Privacy

- The page has no server, no account, and no tracking.
- Sound and pictures stay on the device. The page does not record or save them.
- The Content Security Policy in `index.html` stops connections to other hosts.
- The QR code of the report puts the results after the `#` in the address. A
  browser does not send that part to a server.

## Run it on your computer

You need Python 3 for the local server and Node.js 22 or later for the tests.
There is nothing to install.

```bash
npm start
```

Open http://localhost:8080 in a browser. A browser permits the camera and the
microphone only on `localhost` or on an `https` address.

```bash
npm test
```

## Publish it

The page is static, so GitHub Pages can show the repository without a build:

1. Push the `main` branch.
2. Open Settings > Pages in the repository.
3. Select "Deploy from a branch", then `main` and `/ (root)`.

## Files

| Path | Contents |
| --- | --- |
| `tests/` | One file for each test |
| `lang/` | One text file for each language |
| `manual/` | The list of checks to do by hand |
| `js/` | The guided path, the report, and the QR code |
| `spec/` | The automated tests |
| `docs/design.md` | The design and the reasons for it |

[CONTRIBUTING.md](CONTRIBUTING.md) shows how to add a test or a language.

## License

MIT. The QR library in `js/vendor/` is qrcode-generator by Kazuhiko Arase, also
with the MIT license.
