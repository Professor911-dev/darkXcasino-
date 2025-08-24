/*CMD
  command: /togglewin
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// CMD: /togglewin

let adminId = 5075000706; // 🛡️ Replace with your Telegram ID

if (user.telegramid !== adminId) {
  return Bot.sendMessage("❌ You're not authorized.");
}

let isForcedWin = Bot.getProperty("force_win") || false;
isForcedWin = !isForcedWin;

Bot.setProperty("force_win", isForcedWin, "boolean");

Api.sendMessage({
  text: `🎛️ Force Win Mode is now *${isForcedWin ? "ON ✅ (All users win)" : "OFF ❌ (Normal mode)"}*`,
  parse_mode: "Markdown"
});
