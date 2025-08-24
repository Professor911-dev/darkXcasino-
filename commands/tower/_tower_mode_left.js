/*CMD
  command: /tower_mode_left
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

// ✅ Correctly fetch global tower data
let stored = Bot.getProperty("tower_data");

// ✅ Proper "Not your game" check
if (!stored || stored.owner_id != user.telegramid) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Not your game.",
    show_alert: false
  });
  return;
}

// ✅ Rotate mode
let current = User.getProperty("tower_mode") || "Medium";
let next = current === "Easy" ? "Hard" : current === "Medium" ? "Easy" : "Medium";
User.setProperty("tower_mode", next);

// ✅ Restart tower with new mode
Bot.runCommand("/tower ");
