/*CMD
  command: play_again_btn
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

let gameKey = "pump_game_" + chat.chatid + "_" + user.telegramid;
let game = Bot.getProperty(gameKey);

if (!game || game.owner_id !== user.telegramid) {
  return Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Not Your Game !",
    show_alert: true
  });
}

let bet = game.bet;
let balance = Libs.ResourcesLib.userRes("balance");
let houseBalance = Libs.ResourcesLib.anotherChatRes("house_balance", "global");

if (balance.value() < bet) {
  return Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Not enough balance to play again!",
    show_alert: true
  });
}

// Start new game
balance.remove(bet);

// ✅ House ko bet add karo
houseBalance.add(bet);

let newGame = {
  userId: user.telegramid,
  owner_id: user.telegramid,
  bet: bet,
  multiplier: 1.00,
  isActive: true,
  chat_id: chat.chatid,
  reply_to_message_id: game.reply_to_message_id  // 🟢 Use previous reply message ID
};

Bot.setProperty(gameKey, newGame, "json");

let buttons = [
  [
    { text: "🎈 Pump", callback_data: "pump_btn" }, 
    { text: "💸 Cashout", callback_data: "cashout_btn" }
  ]
];

Api.sendMessage({
  chat_id: chat.chatid,
  text: `🎈 *Pump Balloon Game Started Again!*\n\nBet: *₹${bet.toFixed(2)}*\nMultiplier: *1.00x*\n\nPump carefully!`,
  parse_mode: "Markdown",
  reply_to_message_id: game.reply_to_message_id,  // ✅ Reply to user's original message
  reply_markup: { inline_keyboard: buttons }
});
