const { create } = require('@open-wa/wa-automate');

create({
  sessionId: "ADE-BOT",
  multiDevice: true,
  headless: true,
  disableSpins: true,
  useChrome: true,
}).then(client => start(client));

const repliedContacts = new Set();

function start(client) {
  console.log("✅ ADE WhatsApp Bot is running!");

  client.onMessage(async message => {
    const from = message.from;

    if (!repliedContacts.has(from)) {
      await client.sendText(from, "Ade is offline now, talk later");
      repliedContacts.add(from);
    }
  });
}
