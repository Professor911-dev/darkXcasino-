/*CMD
  command: /tower_stop
  help: 
  need_reply: false
  auto_retry_time: 
  folder: tower

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// 🔹 Command: /tower_stopall

// ✅ Check admin
let adminList = [5075000706]; // replace with your admin Telegram IDs

if (adminList.indexOf(user.telegramid) === -1) {
  return Api.sendMessage({
    text: "❌ You are not authorized to stop the Tower game globally.",
    parse_mode: "Markdown"
  });
}

// ✅ Set global stop flag
Bot.setProperty("tower_global_stop", true, "bool");

Api.sendMessage({
  text: "❌ Tower currently *stop*.",
  parse_mode: "Markdown"
});
