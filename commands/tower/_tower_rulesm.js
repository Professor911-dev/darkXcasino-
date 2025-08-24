/*CMD
  command: /tower_rulesm
  help: 
  need_reply: false
  auto_retry_time: 
  folder: tower

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// 🔹 Command: /tower_rules

let messageText = 
`🐒 *Monkey Tower Rules*

• 🐒 Climb up the tree to increase the multiplier.

• 🟢 Difficulty chosen will influence the payout multiplier progression.

• 💰 You can lock in your winnings at any time after at least one climb.

• 🐍 Once you hit the snake, the game ends and the bet is lost.

• 🍌 The game ends when you reach the top and get bananas.`;

Api.editMessageText({
  chat_id: chat.chatid,
  message_id: request.message.message_id,
  text: messageText,
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: [
      [
        { text: "⬅️ Back", callback_data: "/towerok" }
      ]
    ]
  }
});
