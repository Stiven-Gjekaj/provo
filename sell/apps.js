// The apps that a backup can miss. All devices show these steps.
export default {
  id: "apps",
  checked: "2026-12-29",
  steps: {
    move: {
      sources: [
        ["Google: Get verification codes with Google Authenticator", "https://support.google.com/accounts/answer/1066447"],
        ["WhatsApp: About changing phones", "https://faq.whatsapp.com/1197347060992858/"],
        ["WhatsApp: Can't transfer chat history", "https://faq.whatsapp.com/1039228717453239/"],
      ],
      en: [
        "Two-factor codes: open the code app on your new device. Make sure that it shows the codes of all your accounts.",
        "In Google Authenticator without an account, select Menu > Transfer codes > Export codes on this device. Scan the code with your new device.",
        "Bank apps: sign in on your new device while you still have this one. The bank can ask this device to approve the new one. Ask your bank for its steps.",
        "WhatsApp: move the chats before you activate WhatsApp on your new phone. The WhatsApp page below has the steps.",
        "Open your old chats on the new phone. Do not erase this device before you see them there.",
        "Other chat apps, for example Viber and Signal, have their own steps. Open the help of each app.",
      ],
      sq: [
        "Kodet me dy hapa: hap aplikacionin e kodeve në pajisjen e re. Sigurohu që i tregon kodet e të gjitha llogarive të tua.",
        "Në Google Authenticator pa llogari, zgjidh Menu > Transfer codes > Export codes në këtë pajisje. Skanoje kodin me pajisjen e re.",
        "Aplikacionet e bankës: hyr në pajisjen e re sa e ke ende këtë. Banka mund t'i kërkojë kësaj pajisjeje ta miratojë të renë. Pyete bankën tënde për hapat e saj.",
        "WhatsApp: transferoji bisedat para se ta aktivizosh WhatsApp-in në telefonin e ri. Faqja e WhatsApp-it më poshtë i ka hapat.",
        "Hapi bisedat e vjetra në telefonin e ri. Mos e fshi këtë pajisje para se t'i shohësh atje.",
        "Aplikacionet e tjera të bisedave, për shembull Viber dhe Signal, kanë hapat e tyre. Hap ndihmën e çdo aplikacioni.",
      ],
    },
  },
};
