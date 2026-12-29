const SELL = ["Apple: Before you sell, give away, or trade in your iPhone or iPad", "https://support.apple.com/en-us/109511"];

export default {
  id: "ios",
  version: "iOS 26, iPadOS 26",
  checked: "2026-12-29",
  steps: {
    backup: {
      sources: [
        ["Apple: Back up with iCloud", "https://support.apple.com/en-us/108366"],
        ["Apple: What does iCloud back up?", "https://support.apple.com/en-us/108770"],
        SELL,
      ],
      en: [
        "Connect to Wi-Fi. Open Settings, select your name, then select iCloud > iCloud Backup.",
        "Select Back Up Now. Stay on Wi-Fi until it ends. The date of the last backup is below the button.",
        "Do you have your new device? Move the data to it with Quick Start.",
        "Open one photo and one file on your new device, or at iCloud.com on a different device.",
        "iCloud.com shows only the photos and files that sync with iCloud. It does not show the contents of iCloud Backup.",
        "Do not delete photos, contacts, or files by hand while you are signed in to iCloud. Apple says that this also deletes them from iCloud and from your other devices.",
      ],
      sq: [
        "Lidhu me Wi-Fi. Hap Settings, zgjidh emrin tënd, pastaj zgjidh iCloud > iCloud Backup.",
        "Zgjidh Back Up Now. Qëndro në Wi-Fi derisa të mbarojë. Data e kopjes së fundit është nën buton.",
        "E ke pajisjen e re? Kaloji të dhënat në të me Quick Start.",
        "Hap një foto dhe një skedar në pajisjen e re, ose te iCloud.com në një pajisje tjetër.",
        "iCloud.com tregon vetëm fotot dhe skedarët që sinkronizohen me iCloud. Nuk e tregon përmbajtjen e iCloud Backup.",
        "Mos fshi foto, kontakte ose skedarë me dorë sa je i lidhur me iCloud. Apple thotë se kjo i fshin edhe nga iCloud dhe nga pajisjet e tua të tjera.",
      ],
    },
    move: {
      sources: [SELL],
      en: [
        "Does your phone number change? Add the new number to the trusted phone numbers of your Apple Account. Without it, you can lose access to the account.",
      ],
      sq: [
        "Po ndryshon numri yt i telefonit? Shtoje numrin e ri te numrat e besuar të Apple Account. Pa të, mund ta humbasësh hyrjen në llogari.",
      ],
    },
    accounts: {
      sources: [SELL, ["Apple: Sign out of your Apple Account", "https://support.apple.com/en-us/104958"]],
      en: [
        "Unpair your Apple Watch, if you have one.",
        "Cancel your AppleCare plan or transfer it to the new owner, if you have one.",
        "Open Settings, select your name, then select iCloud. The status icon must be green.",
        "Go back. Scroll down and select Sign Out.",
        "Select \"Sign Out But Don't Erase\". Do not erase the device in this step.",
        "On iOS 18 or earlier, the device asks for the password of your Apple Account. Enter it there, then select Turn Off.",
        "If your new phone is not an iPhone, deregister iMessage. The first Apple page below has the link.",
      ],
      sq: [
        "Shkëpute Apple Watch (unpair), nëse ke një të tillë.",
        "Anuloje planin AppleCare ose kaloja pronarit të ri, nëse e ke.",
        "Hap Settings, zgjidh emrin tënd, pastaj zgjidh iCloud. Ikona e gjendjes duhet të jetë e gjelbër.",
        "Kthehu prapa. Zbrit poshtë dhe zgjidh Sign Out.",
        "Zgjidh \"Sign Out But Don't Erase\". Mos e fshi pajisjen në këtë hap.",
        "Në iOS 18 ose më të vjetër, pajisja kërkon fjalëkalimin e Apple Account. Shkruaje atje, pastaj zgjidh Turn Off.",
        "Nëse telefoni i ri nuk është iPhone, çregjistroje iMessage. Faqja e parë e Apple më poshtë e ka lidhjen.",
      ],
    },
    sim: {
      sources: [
        ["Apple: Remove the SIM card", "https://support.apple.com/en-us/109357"],
        ["Apple: Erase an eSIM", "https://support.apple.com/en-us/102421"],
      ],
      en: [
        "SIM card: put a paper clip into the hole beside the SIM tray and push. Take out the card and put the tray back. Some models have no tray.",
        "eSIM: move your number to your new phone first. Your carrier can help you.",
        "On an iPhone, open Settings > Cellular. On an iPad, open Settings > Cellular Data. The name can be different in your region.",
        "Select Delete eSIM. If you have more than one plan, select the plan, then select Delete Plan.",
        "This does not cancel your contract. To cancel it, contact your carrier.",
        "An iPhone or iPad has no memory card.",
      ],
      sq: [
        "Karta SIM: fut një kapëse letre në vrimën pranë mbajtëses së SIM-it dhe shtyj. Nxirre kartën dhe ktheje mbajtësen. Disa modele nuk kanë mbajtëse.",
        "eSIM: kaloje më parë numrin në telefonin e ri. Operatori yt mund të të ndihmojë.",
        "Në iPhone, hap Settings > Cellular. Në iPad, hap Settings > Cellular Data. Emri mund të jetë tjetër në vendin tënd.",
        "Zgjidh Delete eSIM. Nëse ke më shumë se një plan, zgjidhe planin, pastaj zgjidh Delete Plan.",
        "Kjo nuk e anulon kontratën. Për ta anuluar, kontakto operatorin.",
        "iPhone dhe iPad nuk kanë kartë memorie.",
      ],
    },
    erase: {
      sources: [SELL, ["Apple: Erase iPhone", "https://support.apple.com/guide/iphone/erase-iphone-iph7a2a9399b/ios"]],
      en: [
        "Open Settings > General > Transfer or Reset.",
        "Select Erase All Content and Settings.",
        "If the device asks for its passcode, enter it on the device.",
        "If the device asks about the eSIM, select to erase it. Do this only if your number already operates on your new phone.",
        "Confirm the erase. Wait until the device starts again.",
      ],
      sq: [
        "Hap Settings > General > Transfer or Reset.",
        "Zgjidh Erase All Content and Settings.",
        "Nëse pajisja kërkon kodin e saj, shkruaje në pajisje.",
        "Nëse pajisja pyet për eSIM-in, zgjidh ta fshish. Bëje këtë vetëm nëse numri yt punon tashmë në telefonin e ri.",
        "Konfirmoje fshirjen. Prit derisa pajisja të ndizet përsëri.",
      ],
    },
    final: {
      sources: [["Apple: Activation Lock for iPhone and iPad", "https://support.apple.com/en-us/108794"], SELL],
      en: [
        "The device must show the Hello screen.",
        "Start the setup with the buyer. The device must not ask for your Apple Account.",
        "Does it ask for your account? Then the lock is still on. Enter your password on the device, or remove the device from your account in a browser.",
        "Remove the device from the list of trusted devices of your Apple Account.",
      ],
      sq: [
        "Pajisja duhet të tregojë ekranin Hello.",
        "Filloje konfigurimin bashkë me blerësin. Pajisja nuk duhet të kërkojë Apple Account tënd.",
        "Kërkon llogarinë tënde? Atëherë bllokimi është ende aktiv. Shkruaje fjalëkalimin në pajisje, ose hiqe pajisjen nga llogaria jote në një shfletues.",
        "Hiqe pajisjen nga lista e pajisjeve të besuara të Apple Account.",
      ],
    },
  },
};
