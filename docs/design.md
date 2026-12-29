<div align="center">
  <a href="../README.md"><img src="../assets/wordmark.svg" alt="Provo" width="420"></a>
</div>

# Design

Provo checks a used phone or laptop before a person buys it. The page is
static. It also helps a person who sells a device. It has no server, no account,
and no tracking.

## The path of the buyer

1. Start. The buyer selects "Check this device" or "Check another device".
2. Another device. The page shows a QR code and the short address.
3. Tests. Each screen has one test. The buyer selects Pass, Fail, or Skip.
4. Manual checks. The page tells the buyer where to look.
5. Report. The buyer copies it, saves it, or scans it with a different phone.

## The path of the seller

1. Select the device.
2. Make the test report.
3. Back up, and open one photo and one file from the backup.
4. Move what a backup can miss.
5. Stop. "Does your backup work?"
6. Remove the accounts and locks.
7. Remove the SIM and the memory card.
8. Scan the code with a second phone.
9. Erase.
10. Final check.

## Decisions for the seller

- The report comes first, because the seller cannot make it after the erase.
- The stop screen comes before the accounts, because the sign-out on iOS 26
  also offers to erase the device.
- The second phone keeps the last steps open, because the erase closes the page.
- The steps are in files, with their source, version, and date. A reader can
  thus compare them with the page of the maker.
- The page does not erase, and it does not ask for a password or a code.
- If a trade-in store erases the device with the seller, the seller follows the
  store.

## Decisions

- Plain HTML, CSS, and JavaScript. There is no framework and no build step.
  A framework adds size and makes a contribution harder.
- One file for each test, and one text file for each language. A static page
  cannot list a directory, so each new file also needs one line in an index.
- The page hides a test only when the browser cannot do it. If the browser
  can use a camera but finds none, the test stays, because a missing camera
  can be a fault.
- A browser cannot reliably detect a physical keyboard. The keyboard test
  appears on laptops and not on phones or tablets.
- The report QR code puts the results after the `#` in the address. A browser
  does not send that part to a server.
- The Content Security Policy in `index.html` stops connections to other
  hosts. Thus audio and video cannot leave the device by accident.
- The results of a check stay in the tab. They go away with the tab. The progress
  of a seller stays until the seller clears it.
- All files together stay below 200 KB. `spec/size.test.js` checks this.
- The page gives no score and no opinion about the device.
