/*CMD
  command: bjs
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
      { text: "✅ Play", callback_data: "/bj" },
      { text: "⬅️ Back", callback_data: "/original" }
    ]
  ]
};

let messageText =
`🃏 *Play Blackjack Game*

play blackjack Get cards close to 21 but don’t go over! Beat the dealer’s hand to win!`;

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
