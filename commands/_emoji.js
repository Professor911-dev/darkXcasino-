/*CMD
  command: /emoji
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

let keyboard = {
  inline_keyboard: [
    [
      { text: "🎲 Dice", callback_data: "/dices" },
      { text: "🎯 Darts", callback_data: "dartss" }
    ],
    [
      { text: "🏀 Basketball", callback_data: "base" },
      { text: "⚽ Football", callback_data: "balls" }
    ],
    [
      { text: "🎳 Bowling", callback_data: "bl" },
      { text: "🔮 Predict", callback_data: "/predict" }
    ],
    [
      { text: "⬅️ Back", callback_data: "/games" }
    ]
  ]
};

let messageText = 
`🎮 *Choose Your Game*

Select one of the games below to start playing:`;

// Send ya edit message
if (request.message && request.message.message_id) {
  Api.editMessageText({
    chat_id: chat.chatid,
    message_id: request.message.message_id,
    text: messageText,
    parse_mode: "Markdown",
    reply_markup: keyboard
  });
} else {
  Api.sendMessage({
    chat_id: chat.chatid,
    text: messageText,
    parse_mode: "Markdown",
    reply_markup: keyboard
  });
}
