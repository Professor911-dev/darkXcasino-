/*CMD
  command: /onAddress_LTC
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

if (json.result == 100 && json.address) {
  let address = json.address;

  Bot.sendMessage("✅ *Your LTC Deposit Address:*\n\n`" + address + "`\n\nSend LTC to this address and your balance will update automatically.", {
    parse_mode: "Markdown"
  });

} else {
  Bot.sendMessage("❌ Failed to get LTC address. Try again later.");
}
