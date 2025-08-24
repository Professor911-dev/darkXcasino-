/*CMD
  command: limbi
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
      { text: "✅ Play", callback_data: "/limbo" },
      { text: "⬅️ Back", callback_data: "/original" }
    ]
  ]
};

let messageText =
`⚡ *Limbo Game*

To play, use:
/limbo <amount> <multiplier>

Examples:
/limbo 5.50 2
/limbo half 3
/limbo all 10

💡 Minimum Multiplier: 1.01x`;

Api.editMessageText({
  chat_id: chat.chatid,
  message_id: request.message.message_id,
  text: messageText,
  parse_mode: "Markdown",
  reply_markup: keyboard
});
