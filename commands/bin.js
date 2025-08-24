/*CMD
  command: bin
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
      { text: "✅ Play", callback_data: "/highlow" },
      { text: "⬅️ Back", callback_data: "/original" }
    ]
  ]
};

let messageText =
`🚀 *Play Highlow*

To play, type:
/highlow <amount> <high/low>

*Examples:*
/highlow 100 high
/highlow half low
/highlow all high`;

Api.editMessageText({
  chat_id: chat.chatid,
  message_id: request.message.message_id,
  text: messageText,
  parse_mode: "Markdown",
  reply_markup: keyboard
});
