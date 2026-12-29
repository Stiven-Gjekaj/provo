const SELL = [
  "Microsoft: Before you recycle, sell, or gift your Windows PC",
  "https://support.microsoft.com/en-us/accounts-billing/security/before-you-recycle-sell-or-gift-your-xbox-or-windows-pc",
];
const RESET = ["Microsoft: Reset your PC", "https://support.microsoft.com/en-us/windows/experience/backup-recovery/reset-your-pc"];
const KEY = [
  "Microsoft: Find your BitLocker recovery key",
  "https://support.microsoft.com/en-us/windows/security/encryption/find-your-bitlocker-recovery-key",
];

export default {
  id: "windows",
  version: "Windows 11",
  checked: "2026-12-29",
  steps: {
    backup: {
      sources: [
        [
          "Microsoft: Windows Backup",
          "https://support.microsoft.com/en-us/windows/experience/backup-recovery/back-up-and-restore-with-windows-backup",
        ],
        SELL,
      ],
      en: [
        "Select Start, type backup, and open Windows Backup.",
        "Open Folders. Turn on Desktop, Documents, Pictures, Videos, and Music. Then select Back up.",
        "The files go to OneDrive. A free account has 5 GB. If you have more, copy the files to an external drive.",
        "Windows Backup copies only these folders. Copy files from other folders and other drives yourself.",
        "Open onedrive.com on a different device and open one photo and one file. If you use an external drive, open them on a different computer.",
      ],
      sq: [
        "Zgjidh Start, shkruaj backup dhe hap Windows Backup.",
        "Hap Folders. Ndiz Desktop, Documents, Pictures, Videos dhe Music. Pastaj zgjidh Back up.",
        "Skedarët shkojnë në OneDrive. Një llogari falas ka 5 GB. Nëse ke më shumë, kopjoji skedarët në një disk të jashtëm.",
        "Windows Backup i kopjon vetëm këto dosje. Kopjoji vetë skedarët nga dosjet dhe disqet e tjera.",
        "Hap onedrive.com në një pajisje tjetër dhe hap një foto dhe një skedar. Nëse përdor një disk të jashtëm, hapi në një kompjuter tjetër.",
      ],
    },
    accounts: {
      sources: [SELL, KEY, RESET],
      en: [
        "Microsoft gives this order: back up, reset, then remove the PC from your account. It gives no sign-out step before the reset.",
        "Is the PC encrypted? Find the BitLocker recovery key first. Open aka.ms/myrecoverykey on a different device. Do not type the key into this page.",
        "Does the PC belong to a company or a school? Ask its IT support before you sell it.",
        "Remove the PC from your Microsoft account after the erase. The final check has these steps.",
      ],
      sq: [
        "Microsoft jep këtë radhë: bëj kopjen, rivendose PC-në, pastaj hiqe nga llogaria jote. Nuk jep hap për të dalë nga llogaria para rivendosjes.",
        "A është PC-ja e enkriptuar? Gjeje më parë çelësin BitLocker recovery key. Hap aka.ms/myrecoverykey në një pajisje tjetër. Mos e shkruaj çelësin në këtë faqe.",
        "A i përket PC-ja një kompanie ose një shkolle? Pyete më parë IT-në e saj para se ta shesësh.",
        "Hiqe PC-në nga llogaria Microsoft pas fshirjes. Kontrolli i fundit i ka këta hapa.",
      ],
    },
    sim: {
      sources: [
        [
          "Microsoft: Safely remove hardware",
          "https://support.microsoft.com/en-us/windows/hardware/safely-remove-hardware-in-windows",
        ],
        [
          "Microsoft: Use an eSIM on a Windows PC",
          "https://support.microsoft.com/en-us/windows/experience/connectivity-networking/use-an-esim-to-get-a-cellular-data-connection-on-your-windows-pc",
        ],
      ],
      en: [
        "Memory cards and USB drives: right-click the \"Safely Remove Hardware and Eject Media\" icon near the clock. Select Eject, then take out the card or the drive.",
        "Most PCs have no SIM. If yours has a SIM card, take it out.",
        "eSIM: open Settings > Network & internet > Cellular > eSIM profiles. Select the profile, then select Delete.",
        "Your carrier can need to give you the eSIM again on a new device. Contact your carrier first. This does not cancel your contract.",
      ],
      sq: [
        "Kartat e memories dhe disqet USB: kliko me të djathtën ikonën \"Safely Remove Hardware and Eject Media\" pranë orës. Zgjidh Eject, pastaj nxirre kartën ose diskun.",
        "Shumica e PC-ve nuk kanë SIM. Nëse e jotja ka kartë SIM, nxirre.",
        "eSIM: hap Settings > Network & internet > Cellular > eSIM profiles. Zgjidhe profilin, pastaj zgjidh Delete.",
        "Operatori mund të duhet të ta japë përsëri eSIM-in në një pajisje të re. Kontaktoje më parë operatorin. Kjo nuk e anulon kontratën.",
      ],
    },
    erase: {
      sources: [RESET, SELL],
      en: [
        "Open Settings > System > Recovery.",
        "Select Reset PC, then select \"Remove everything\".",
        "Turn on \"Clean data\". Microsoft recommends it when you sell the PC. It takes more time.",
        "Follow the instructions on the screen to start the reset.",
        "The screen can stay black for more than 15 minutes. Do not turn off or restart the PC by hand.",
      ],
      sq: [
        "Hap Settings > System > Recovery.",
        "Zgjidh Reset PC, pastaj zgjidh \"Remove everything\".",
        "Ndize \"Clean data\". Microsoft e rekomandon kur e shet PC-në. Zgjat më shumë.",
        "Ndiqi udhëzimet në ekran për ta filluar rivendosjen.",
        "Ekrani mund të mbetet i zi për më shumë se 15 minuta. Mos e fik dhe mos e rindiz vetë PC-në.",
      ],
    },
    final: {
      sources: [SELL],
      en: [
        "The PC must show the first setup screen of Windows.",
        "The setup must not ask for your old account, or for the account of a company or a school.",
        "On a different device, open account.microsoft.com/devices and sign in there. Find the PC and select Show details.",
        "Select More actions > Remove. Then select Unlink for the same PC.",
      ],
      sq: [
        "PC-ja duhet të tregojë ekranin e parë të konfigurimit të Windows.",
        "Konfigurimi nuk duhet të kërkojë llogarinë tënde të vjetër, ose llogarinë e një kompanie apo shkolle.",
        "Në një pajisje tjetër, hap account.microsoft.com/devices dhe hyr atje. Gjeje PC-në dhe zgjidh Show details.",
        "Zgjidh More actions > Remove. Pastaj zgjidh Unlink për të njëjtën PC.",
      ],
    },
  },
};
