/*CMD
  command: /notifications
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

// Command: /notifications

let key = "notifications_" + user.telegramid;
let notifications = Bot.getProperty(key, []);

let messageText;
if (!notifications || notifications.length === 0) {
  messageText = "🔔 You have no notifications.";
} else {
  messageText = "🔔 <b>Notifications:</b>\n\n";
  for (let i = 0; i < notifications.length; i++) {
    let n = notifications[i];

    if (typeof n === "string") {
      // Old string-based
      messageText += `${i + 1}. ${n}\n\n`; // Added gap
    } else {
      // Structured
      let formattedText = n.text
        .replace(/\*/g, "<b>") // basic replace
        .replace(/<b>(.*?)<b>/g, "<b>$1</b>"); // fix nested

      // Display time only if exists, no 🟢
      let timePart = n.time ? ` <i>${n.time}</i>` : "";

      messageText += `${n.emoji} ${formattedText}${timePart}\n\n`; // Clean with gap
    }
  }
}

// Check notification toggle
let notificationsOff = Bot.getProperty("notifications_off_" + user.telegramid);

let button = [
  [
    { text: "🗑️ Clear All", callback_data: "clear_notifications" },
    {
      text: notificationsOff ? "🔔 Notification On" : "🔕 Notification Off",
      callback_data: "toggle_notifications"
    }
  ],
  [
    { text: "⬅️ Back", callback_data: "/option" }
  ]
];

if (request.message && request.message.message_id) {
  Api.editMessageText({
    message_id: request.message.message_id,
    chat_id: chat.chatid,
    text: messageText.trim(),
    parse_mode: "HTML",
    reply_markup: { inline_keyboard: button }
  });
} else {
  Api.sendMessage({
    chat_id: chat.chatid,
    text: messageText.trim(),
    parse_mode: "HTML",
    reply_markup: { inline_keyboard: button }
  });
}
