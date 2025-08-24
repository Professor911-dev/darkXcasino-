/*CMD
  command: blackjack_stand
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

// CMD: blackjack_stand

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

let dealerCards = game.dealerCards;
let dealerTotal = game.dealerTotal;

// Dealer draws
while (dealerTotal < 17) {
  let newCard = Math.floor(Math.random() * 10) + 2;
  dealerCards.push(newCard);
  dealerTotal += newCard;
}

let playerTotal = game.playerTotal;
let resultText = "";
let balance = Libs.ResourcesLib.userRes("balance");

if (dealerTotal > 21 || playerTotal > dealerTotal) {
  resultText = `🎉 *You Won!* +₹${game.bet * 2}`;
  balance.add(game.bet * 2);
} else if (dealerTotal === playerTotal) {
  resultText = `🤝 *It's a Draw!* +₹${game.bet}`;
  balance.add(game.bet);
} else {
  resultText = `❌ *You Lost!*`;
}

// Show result
Api.editMessageText({
  chat_id: request.message.chat.id,
  message_id: request.message.message_id,
  text: `🃏 *Blackjack Result*

👤 Your Cards: ${game.playerCards.join(" + ")} = *${playerTotal}*
🤖 Dealer's Cards: ${dealerCards.join(" + ")} = *${dealerTotal}*

Bet: *₹${game.bet}*

${resultText}`,
  parse_mode: "Markdown"
});

Api.answerCallbackQuery({ callback_query_id: request.id });
Bot.setProperty("bj_" + user.telegramid, null); // Clear game
