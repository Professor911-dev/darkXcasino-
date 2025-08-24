/*CMD
  command: drdr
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
      { text: "✅ Play", url: "https://t.me/darkXcasino" },
      { text: "⬅️ Back", callback_data: "/original" }
    ]
  ]
};

let messageText =
`🎲 *Dice Roulette* 

To play Dice Roulette do /dr <number> <amount>.
*Examples:*
• /dr odd 1
• /dr even 1
• /dr high 2
• /dr 1-3 3
• /dr 1,2,3 4`;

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
