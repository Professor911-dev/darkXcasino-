/*CMD
  command: /bj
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

// CMD: /blackjack

let bet = parseFloat(params); // Example: /blackjack 10

if (!bet || bet <= 0) {
  return Api.sendMessage({
    chat_id: user.telegramid,
    text: "❌ Please enter a valid bet amount.\nExample: `/bj 10`",
    parse_mode: "Markdown",
    reply_to_message_id: request.message_id
  });
}

let balance = Libs.ResourcesLib.userRes("balance");

if (balance.value() < bet) {
  return Api.sendMessage({
    chat_id: user.telegramid,
    text: "❌ Not enough balance. Please deposit first.",
    reply_to_message_id: request.message_id
  });
}

balance.add(-bet); // Deduct bet

let playerCard1 = Math.floor(Math.random() * 10) + 2;
let playerCard2 = Math.floor(Math.random() * 10) + 2;
let dealerCard1 = Math.floor(Math.random() * 10) + 2;

let playerTotal = playerCard1 + playerCard2;
let dealerTotal = dealerCard1;

// Save game with owner
Bot.setProperty("bj_" + user.telegramid, {
  owner: user.telegramid,
  playerCards: [playerCard1, playerCard2],
  dealerCards: [dealerCard1],
  playerTotal: playerTotal,
  dealerTotal: dealerTotal,
  bet: bet
}, "json");

let buttons = [
  [
    { title: "🎯 Hit", command: "blackjack_hit" },
    { title: "🛑 Stand", command: "blackjack_stand" }
  ]
];

Bot.sendInlineKeyboard(buttons,
`🃏 *Blackjack Started!*

👤 Your Cards: ${playerCard1} + ${playerCard2} = *${playerTotal}*
🤖 Dealer's Card: ${dealerCard1} + ❓ = ?

Bet: *₹${bet}*

_Choose Hit or Stand_`,
{ parse_mode: "Markdown", reply_to_message_id: request.message_id });
