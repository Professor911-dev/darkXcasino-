/*CMD
  command: /option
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

// 🔹 Prepare Buttons
var buttons = [
  [
    { text: "🎖 VIP Levels", callback_data: "/oh" },
    { text: "🎁 Bonus", callback_data: "/bonus" }
  ],
  [
    { text: "💸 Rakeback", callback_data: "/rb" },
    { text: "🔔 Notification", callback_data: "/notifications" }
  ],
  [
    { text: "🔙 Back", callback_data: "/home" } // 🔹 Added Back Button
  ]
];

// 🔹 Prepare Message Text
var messageText = "Use the buttons below to navigate:";

// 🔹 Send or Edit Message
if (request.message && request.message.message_id) {
  Api.editMessageText({
    chat_id: chat.chatid,
    message_id: request.message.message_id,
    text: messageText,
    parse_mode: "Markdown",
    reply_markup: { inline_keyboard: buttons }
  });
} else {
  Api.sendMessage({
    chat_id: chat.chatid,
    text: messageText,
    parse_mode: "Markdown",
    reply_markup: { inline_keyboard: buttons }
  });
}
