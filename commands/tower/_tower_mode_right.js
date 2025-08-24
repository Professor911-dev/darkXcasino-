/*CMD
  command: /tower_mode_right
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

// ✅ Rotate mode Easy -> Medium -> Hard -> Easy ...
let current = User.getProperty("tower_mode") || "Medium";
let next;

if (current === "Easy") {
  next = "Medium";
} else if (current === "Medium") {
  next = "Hard";
} else {
  next = "Easy";
}

User.setProperty("tower_mode", next);

// ✅ Restart tower with new mode (no trailing space)
Bot.runCommand("/tower");
