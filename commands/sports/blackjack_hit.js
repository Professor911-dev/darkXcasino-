/*CMD
  command: blackjack_hit
  help: 
  need_reply: false
  auto_retry_time: 
  folder: sports

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// CMD: blackjack_hit

let game = Bot.getProperty("bj_" + user.telegramid);
if (!game) {
  return Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Game not found. Use /blackjack to start a new one.",
    show_alert: false
  });
}

// Restrict to owner
if (user.telegramid !== game.owner) {
  return Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "🚫 You are not allowed to play this game.",
    show_alert: false
  });
}

// Draw card
let newCard = Math.floor(Math.random() * 10) + 2;
game.playerCards.push(newCard);
game.playerTotal += newCard;

// If bust
if (game.playerTotal > 21) {
  Bot.setProperty("bj_" + user.telegramid, null); // Clear game
  return Api.editMessageText({
    chat_id: request.message.chat.id,
    message_id: request.message.message_id,
    text: `💥 You drew ${newCard}. Total: *${game.playerTotal}*

❌ *You busted!* You lost ₹${game.bet}`,
    parse_mode: "Markdown"
  });
}

// Save game
Bot.setProperty("bj_" + user.telegramid, game, "json");

// Update game message
Api.editMessageText({
  chat_id: request.message.chat.id,
  message_id: request.message.message_id,
  text: `🃏 *Blackjack Game*

👤 Your Cards: ${game.playerCards.join(" + ")} = *${game.playerTotal}*
🤖 Dealer's Card: ${game.dealerCards[0]} + ❓ = ?

Bet: *₹${game.bet}*

🎯 Choose your next move.`,
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: [
      [
        { text: "🎯 Hit", callback_data: "blackjack_hit" },
        { text: "🛑 Stand", callback_data: "blackjack_stand" }
      ]
    ]
  }
});

Api.answerCallbackQuery({ callback_query_id: request.id });
