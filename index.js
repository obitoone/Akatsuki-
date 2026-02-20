const { default: makeWASocket, useMultiFileAuthState } = require("@whiskeysockets/baileys")

async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState("auth")

  const sock = makeWASocket({
    auth: state,
    printQRInTerminal: true
  })

  sock.ev.on("creds.update", saveCreds)

  sock.ev.on("messages.upsert", async (m) => {
    const msg = m.messages[0]
    if (!msg.message || msg.key.fromMe) return

    const text = msg.message.conversation || ""

    if (text.toLowerCase() === "salut") {
      await sock.sendMessage(msg.key.remoteJid, { text: "Salut 👋 Je suis le bot Akatsuki de Gaby 🤖" })
    }

    if (text.toLowerCase() === "menu") {
      await sock.sendMessage(msg.key.remoteJid, { 
        text: "🔥 BOT AKATSUKI GABY 🔥\n1️⃣ salut\n2️⃣ creator" 
      })
    }

    if (text.toLowerCase() === "creator") {
      await sock.sendMessage(msg.key.remoteJid, { text: "Créé par Gaby Ngouelou 🩸 Akatsuki Bot" })
    }
  })
}

startBot()
