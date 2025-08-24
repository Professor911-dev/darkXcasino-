/*CMD
  command: dartss
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Darts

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
      { text: "✅ Play", url: "https://t.me/darkXcasino" },
      { text: "⬅️ Back", callback_data: "/emoji" }
    ]
  ]
};

let messageText =
`🎯 *Play Dart Game*

If you want to play dart with your friend or the bot, use the /darts command in our group.`;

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
