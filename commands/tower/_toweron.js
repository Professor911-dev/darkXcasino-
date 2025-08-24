/*CMD
  command: /toweron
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

// 🔹 Command: /tower_resumeall

let adminId = 5075000706; // your admin ID

if (user.telegramid !== adminId) {
  return Api.sendMessage({
    text: "❌ *You are not authorized to resume the Tower game globally.*",
    parse_mode: "Markdown"
  });
}

// ✅ Remove global stop flag
Bot.setProperty("tower_global_stop", false, "bool");

Api.sendMessage({
  text: "✅ *Tower game has been resumed globally.*\n\nUsers can now play again.",
  parse_mode: "Markdown"
});
