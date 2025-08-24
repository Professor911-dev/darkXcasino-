/*CMD
  command: /rocketr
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
      { text: "✅ Play", callback_data: "/rocket" },
      { text: "⬅️ Back", callback_data: "/games" }
    ]
  ]
};

let messageText =
`🚀 *Rocket Game*

To play, use:
/rocket <amount>

*Examples:*
/rocket 5.50
/rocket half
/rocket all

🎲 *Multipliers:* 0x, 0.20x, 0.30x, 1x, 2x`;

Api.editMessageText({
  chat_id: chat.chatid,
  message_id: request.message.message_id,
  text: messageText,
  parse_mode: "Markdown",
  reply_markup: keyboard
});
