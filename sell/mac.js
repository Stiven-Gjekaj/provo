const SELL = ["Apple: Before you sell, give away, or trade in your Mac", "https://support.apple.com/en-us/102773"];
const ERASE = ["Apple: Erase your Mac", "https://support.apple.com/en-us/102664"];

export default {
  id: "mac",
  version: "macOS 13",
  checked: "2026-12-29",
  steps: {
    backup: {
      sources: [
        ["Apple: Back up with Time Machine", "https://support.apple.com/en-us/104984"],
        ["Apple: Restore items from Time Machine", "https://support.apple.com/guide/mac-help/restore-files-mh11422/mac"],
      ],
      en: [
        "Connect an external drive. It must have two times the storage of the Mac. Time Machine can ask to erase the drive, so use an empty one.",
        "Open System Settings > General > Time Machine. Select Add Backup Disk, then select the drive.",
        "Select Back Up Now in the Time Machine menu at the top of the screen. Wait until the backup is done.",
        "Open a folder, then open Time Machine with Spotlight. Go to the last backup and look for one photo and one file.",
        "Open the photo and the file from the backup on your new Mac if you have one.",
      ],
      sq: [
        "Lidh një disk të jashtëm. Duhet të ketë dyfishin e hapësirës së Mac-ut. Time Machine mund të kërkojë ta fshijë diskun, prandaj përdor një disk bosh.",
        "Hap System Settings > General > Time Machine. Zgjidh Add Backup Disk, pastaj zgjidhe diskun.",
        "Zgjidh Back Up Now në menynë Time Machine në krye të ekranit. Prit derisa kopja të mbarojë.",
        "Hap një dosje, pastaj hap Time Machine me Spotlight. Shko te kopja e fundit dhe kërko një foto dhe një skedar.",
        "Hape foton dhe skedarin nga kopja në Mac-un e ri, nëse e ke.",
      ],
    },
    accounts: {
      sources: [SELL, ERASE],
      en: [
        "Cancel your AppleCare plan or transfer it to the new owner, if you have one.",
        "Look for System Settings > General > Transfer or Reset > Erase All Content and Settings. Do not start it now.",
        "Does your Mac have it? Then the erase also signs you out of the Apple services. You do not sign out by hand.",
        "This option needs macOS 12 or later, and a Mac with Apple silicon or the T2 chip.",
        "Does your Mac not have it? Open System Settings, select your name, and select Sign Out. Then open Messages > Settings > iMessage and select Sign Out.",
      ],
      sq: [
        "Anuloje planin AppleCare ose kaloja pronarit të ri, nëse e ke.",
        "Kërko System Settings > General > Transfer or Reset > Erase All Content and Settings. Mos e fillo tani.",
        "E ka Mac-u yt? Atëherë fshirja të nxjerr edhe nga shërbimet e Apple. Nuk ke nevojë të dalësh vetë.",
        "Ky opsion kërkon macOS 12 ose më të ri, dhe një Mac me Apple silicon ose me çipin T2.",
        "Nuk e ka Mac-u yt? Hap System Settings, zgjidh emrin tënd dhe zgjidh Sign Out. Pastaj hap Messages > Settings > iMessage dhe zgjidh Sign Out.",
      ],
    },
    sim: {
      sources: [
        ["Apple: Storage devices and Mac", "https://support.apple.com/guide/mac-help/connect-storage-devices-mac-mchl027f1d66/mac"],
      ],
      en: [
        "A Mac has no SIM card.",
        "Memory cards and external drives: select the item in the Finder, then select File > Eject. Then take it out.",
        "Do not leave the backup drive with the Mac.",
      ],
      sq: [
        "Mac-u nuk ka kartë SIM.",
        "Kartat e memories dhe disqet e jashtme: zgjidhe në Finder, pastaj zgjidh File > Eject. Pastaj nxirre.",
        "Mos e lër diskun e kopjes me Mac-un.",
      ],
    },
    erase: {
      sources: [ERASE, SELL],
      en: [
        "Open System Settings > General > Transfer or Reset. Select Erase All Content and Settings.",
        "On macOS 12, open System Preferences, then select Erase All Content and Settings in the menu at the top of the screen.",
        "The Mac asks for the password of the Mac and of your Apple Account. Enter them on the Mac only.",
        "If the Mac asks you to sign in to Apple services again, ignore the message. Select Erase All Content & Settings.",
        "Does your Mac not have this option? Follow the Apple page \"Before you sell\" below. It uses macOS Recovery.",
      ],
      sq: [
        "Hap System Settings > General > Transfer or Reset. Zgjidh Erase All Content and Settings.",
        "Në macOS 12, hap System Preferences, pastaj zgjidh Erase All Content and Settings në menynë në krye të ekranit.",
        "Mac-u kërkon fjalëkalimin e Mac-ut dhe të Apple Account. Shkruaji vetëm në Mac.",
        "Nëse Mac-u të kërkon të hysh përsëri në shërbimet e Apple, mos e merr parasysh mesazhin. Zgjidh Erase All Content & Settings.",
        "Nuk e ka Mac-u yt këtë opsion? Ndiq faqen e Apple \"Before you sell\" më poshtë. Ajo përdor macOS Recovery.",
      ],
    },
    final: {
      sources: [ERASE, ["Apple: Activation Lock for Mac", "https://support.apple.com/en-us/102541"]],
      en: [
        "The Mac starts again. It can ask for a Wi-Fi network, because it must activate.",
        "The Mac must show the setup assistant. It must not ask for your Apple Account.",
        "Does it ask for your account? Then Activation Lock is still on. On a different device, open iCloud.com/find, select the Mac, and remove it.",
        "Do not do the setup. Press and hold the power button until the Mac turns off.",
      ],
      sq: [
        "Mac-u ndizet përsëri. Mund të kërkojë një rrjet Wi-Fi, sepse duhet të aktivizohet.",
        "Mac-u duhet të tregojë asistentin e konfigurimit. Nuk duhet të kërkojë Apple Account tënd.",
        "Kërkon llogarinë tënde? Atëherë Activation Lock është ende aktiv. Në një pajisje tjetër, hap iCloud.com/find, zgjidhe Mac-un dhe hiqe.",
        "Mos e bëj konfigurimin. Shtype dhe mbaje butonin e ndezjes derisa Mac-u të fiket.",
      ],
    },
  },
};
