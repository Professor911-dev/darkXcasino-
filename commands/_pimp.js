/*CMD
  command: /pimp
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
      { text: "✅ Play", callback_data: "gogo" },
      { text: "⬅️ Back", callback_data: "/original" }
    ]
  ]
};

let messageText =
`🎈 *Pump Balloon Game*

To play, type:
/pump <amount>

Examples:
/pump 5.50 - play with $5.50
/pump half - play with half of your balance
/pump all - play all-in`;

Api.editMessageText({
  chat_id: chat.chatid,
  message_id: request.message.message_id,
  text: messageText,
  parse_mode: "Markdown",
  reply_markup: keyboard
});
