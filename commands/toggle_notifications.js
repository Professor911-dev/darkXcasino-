/*CMD
  command: toggle_notifications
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

// Callback: toggle_notifications

let key = "notifications_off_" + user.telegramid;
let currentlyOff = Bot.getProperty(key);

if (currentlyOff) {
  // Turn ON
  Bot.setProperty(key, false, "boolean");
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "🔔 Notifications turned ON.",
    show_alert: false
  });
} else {
  // Turn OFF
  Bot.setProperty(key, true, "boolean");
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "🔕 Notifications turned OFF.",
    show_alert: false
  });
}

// Refresh the same message to update button dynamically
Bot.runCommand("/notifications");
