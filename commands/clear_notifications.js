/*CMD
  command: clear_notifications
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

// Callback: clear_notifications

let nkey = "notifications_" + user.telegramid;
Bot.setProperty(nkey, [], "json");

Api.answerCallbackQuery({
  callback_query_id: request.id,
  text: "✅ All notifications cleared.",
  show_alert: false
});

// Refresh notifications message
Bot.runCommand("/notifications");
