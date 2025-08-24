/*CMD
  command: /handle_static_address
  help: 
  need_reply: false
  auto_retry_time: 
  folder: deposit

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let json = JSON.parse(content);

if (!json.status || json.status !== "success") {
  return Bot.sendMessage("❌ Failed to generate deposit address. Try again later.");
}

let address = json.data.address;
let coin = json.data.coin;
let network = json.data.network;

Bot.sendMessage(
  `📥 *Deposit Address Generated!*\n\n` +
  `💰 *Coin:* ${coin}\n` +
  `🔗 *Network:* ${network}\n` +
  `🏷️ *Your Address:* \`${address}\`\n\n` +
  `Send your funds to this address. Balance will be updated after confirmation.`,
  { parse_mode: "Markdown" }
);
