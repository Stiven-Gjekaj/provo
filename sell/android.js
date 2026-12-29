const RESET = ["Google: Factory reset your Pixel phone", "https://support.google.com/pixelphone/answer/4596836"];
const SAMSUNG = [
  "Samsung: Erase all personal data from a Galaxy phone",
  "https://www.samsung.com/ae/support/mobile-devices/how-do-i-delete-all-of-my-personal-information-from-my-device/",
];

export default {
  id: "android",
  version: "Android 14",
  checked: "2026-12-29",
  steps: {
    backup: {
      sources: [
        ["Google: Back up your Android device", "https://support.google.com/android/answer/2819582"],
        ["Google: Back up photos and videos", "https://support.google.com/photos/answer/6193313"],
        SAMSUNG,
      ],
      en: [
        "Open Settings > Google > All services. Below \"Backup and restore\", select Backup > Back up now.",
        "The first backup can take up to 24 hours. Wait until it is complete.",
        "This backup has your photos only if you use Google Photos. It does not have all your files. Copy the files to Google Drive or to a computer.",
        "Samsung: you can also make a backup with Smart Switch on a computer. It does not copy hidden files or the Secure Folder.",
        "Open photos.google.com on a different device and open one photo. Then open one file from Google Drive or from the computer.",
      ],
      sq: [
        "Hap Settings > Google > All services. Nën \"Backup and restore\", zgjidh Backup > Back up now.",
        "Kopja e parë mund të zgjasë deri në 24 orë. Prit derisa të mbarojë.",
        "Kjo kopje i ka fotot vetëm nëse përdor Google Photos. Nuk i ka të gjithë skedarët. Kopjoji skedarët në Google Drive ose në një kompjuter.",
        "Samsung: mund të bësh kopje edhe me Smart Switch në kompjuter. Nuk i kopjon skedarët e fshehur dhe Secure Folder.",
        "Hap photos.google.com në një pajisje tjetër dhe hap një foto. Pastaj hap një skedar nga Google Drive ose nga kompjuteri.",
      ],
    },
    accounts: {
      sources: [
        ["Google: Remove an account", "https://support.google.com/android/answer/7664951"],
        ["Google: Device protection", "https://support.google.com/android/answer/9459346"],
        RESET,
        ["Samsung: Remove accounts", "https://www.samsung.com/us/support/answer/ANS10002868/"],
      ],
      en: [
        "Restore the data on your new phone first. Google says that the backup of a Pixel phone is deleted when you remove the Google Account.",
        "Make sure that you know the password of your Google Account. If you changed it in the last 24 hours, wait 24 hours before the erase.",
        "Google Account: open Settings > Passwords & accounts. The name can be different, for example \"Users & accounts\".",
        "Select the account, then select Remove account. Do this for each account on the phone.",
        "Samsung: open Settings > Accounts and backup > Manage accounts. Remove the Samsung account and sign out. Then remove each Google Account there.",
        "Other makers, for example Xiaomi, Huawei, and Oppo: remove the account of the maker too. Open the support page of the maker for the steps.",
      ],
      sq: [
        "Riktheji më parë të dhënat në telefonin e ri. Google thotë se kopja e një telefoni Pixel fshihet kur e heq llogarinë Google.",
        "Sigurohu që e di fjalëkalimin e llogarisë Google. Nëse e ke ndryshuar në 24 orët e fundit, prit 24 orë para fshirjes.",
        "Llogaria Google: hap Settings > Passwords & accounts. Emri mund të jetë tjetër, për shembull \"Users & accounts\".",
        "Zgjidhe llogarinë, pastaj zgjidh Remove account. Bëje këtë për çdo llogari në telefon.",
        "Samsung: hap Settings > Accounts and backup > Manage accounts. Hiqe llogarinë Samsung dhe dil prej saj. Pastaj hiq atje çdo llogari Google.",
        "Prodhues të tjerë, për shembull Xiaomi, Huawei dhe Oppo: hiqe edhe llogarinë e prodhuesit. Hap faqen e ndihmës së prodhuesit për hapat.",
      ],
    },
    sim: {
      sources: [
        ["Google: SIM card and Pixel phones", "https://support.google.com/pixelphone/answer/7086887"],
        ["Google: Delete an eSIM", "https://support.google.com/pixelphone/answer/9449293"],
        ["Samsung: Remove an eSIM", "https://www.samsung.com/uk/support/mobile-devices/how-to-use-an-esim-with-your-galaxy-phone/"],
        SAMSUNG,
      ],
      en: [
        "eSIM: move your number to your new phone first. Your carrier can help you.",
        "Then delete the eSIM. Open Settings > Network & internet > Mobile network, select the eSIM, then select Erase eSIM.",
        "Samsung: open Settings > Connections > SIM manager. Select the eSIM, turn it off, then select Remove.",
        "This does not cancel your contract. To cancel it, contact your carrier.",
        "Turn off the phone. Put the SIM tool into the hole of the tray and push. Take out the SIM card and put the tray back.",
        "Memory card: take it out too. The erase does not delete the files on a memory card.",
      ],
      sq: [
        "eSIM: kaloje më parë numrin në telefonin e ri. Operatori yt mund të të ndihmojë.",
        "Pastaj fshije eSIM-in. Hap Settings > Network & internet > Mobile network, zgjidhe eSIM-in, pastaj zgjidh Erase eSIM.",
        "Samsung: hap Settings > Connections > SIM manager. Zgjidhe eSIM-in, fike, pastaj zgjidh Remove.",
        "Kjo nuk e anulon kontratën. Për ta anuluar, kontakto operatorin.",
        "Fike telefonin. Fut mjetin e SIM-it në vrimën e mbajtëses dhe shtyj. Nxirre kartën SIM dhe ktheje mbajtësen.",
        "Karta e memories: nxirre edhe atë. Fshirja nuk i fshin skedarët në kartën e memories.",
      ],
    },
    erase: {
      sources: [RESET, SAMSUNG],
      en: [
        "Charge the phone to 70% or more. Connect it to Wi-Fi. The erase can take up to one hour.",
        "Open Settings > System > Reset options > Erase all data (factory reset).",
        "Select Erase all data. If the phone asks for its PIN, enter it on the phone. Then confirm.",
        "Samsung: open Settings > General management > Reset > Factory data reset. Read the list, then select Delete all.",
        "Use the Settings app and not the buttons of the phone. Wait until the phone starts again.",
      ],
      sq: [
        "Karikoje telefonin në 70% ose më shumë. Lidhe me Wi-Fi. Fshirja mund të zgjasë deri në një orë.",
        "Hap Settings > System > Reset options > Erase all data (factory reset).",
        "Zgjidh Erase all data. Nëse telefoni kërkon PIN-in e tij, shkruaje në telefon. Pastaj konfirmoje.",
        "Samsung: hap Settings > General management > Reset > Factory data reset. Lexoje listën, pastaj zgjidh Delete all.",
        "Përdor aplikacionin Settings dhe jo butonat e telefonit. Prit derisa telefoni të ndizet përsëri.",
      ],
    },
    final: {
      sources: [["Google: Prepare your device for trade-in", "https://support.google.com/store/answer/14282767"]],
      en: [
        "The phone must show its welcome screen.",
        "Start the setup with the buyer and connect to Wi-Fi. The phone must not ask for your old PIN or for an old account.",
        "Does it ask for one? Then the erase is not complete. Enter your account on the phone, remove the account in Settings, and do the erase again.",
      ],
      sq: [
        "Telefoni duhet të tregojë ekranin e mirëseardhjes.",
        "Filloje konfigurimin bashkë me blerësin dhe lidhe me Wi-Fi. Telefoni nuk duhet të kërkojë PIN-in tënd të vjetër ose një llogari të vjetër.",
        "Kërkon një të tillë? Atëherë fshirja nuk është e plotë. Shkruaje llogarinë tënde në telefon, hiqe llogarinë te Settings dhe bëje fshirjen përsëri.",
      ],
    },
  },
};
