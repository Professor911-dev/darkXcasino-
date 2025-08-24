/*CMD
  command: /original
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
      { text: "🎲 Dice Roulette", callback_data: "drdr" },
      { text: "🗼 Tower", callback_data: "/towerok" }
    ],
    [
      { text: "🔥 Pump", callback_data: "/pimp" },
      { text: "⚡ Limbo", callback_data: "limbi" }
    ],
    [
      { text: "🪙 Flip", callback_data: "/flip" },
      { text: "📈 HighLow", callback_data: "bin" }
    ],
    [
      { text: "💰 Bets", callback_data: "/bet" },
      { text: "🃏 Blackjack", callback_data: "bjs" }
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
