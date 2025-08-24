/*CMD
  command: cashout_btn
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
    text: "❌ Not Your Game!",
    show_alert: true
  });
}

if (!game.isActive) {
  return Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Game already ended!",
    show_alert: true
  });
}

// 🛑 Stop the game
game.isActive = false;
Bot.setProperty(gameKey, game, "json");

// 💰 Calculate winnings
let win = +(game.bet * game.multiplier).toFixed(2);
Libs.ResourcesLib.userRes("balance").add(win);

// 🏦 House Balance adjust (User won)
let houseBalance = Libs.ResourcesLib.anotherChatRes("house_balance", "global");
if (win > 0 && !isNaN(win)) {
  let profit = win - game.bet;  // ✅ sirf profit cut hoga
  houseBalance.remove(profit);
}

// 🎁 Add 4% Rakeback
let rakebackKey = "rakeback_" + user.telegramid;
let rakebackRes = Libs.ResourcesLib.userRes(rakebackKey);
let rakeback = +(game.bet * 0.04).toFixed(2);
rakebackRes.add(rakeback);

// 📊 Update stats
let gamePlayed = Libs.ResourcesLib.userRes("gamePlayed");
let gameWin = Libs.ResourcesLib.userRes("gameWin");
let totalWon = Libs.ResourcesLib.userRes("totalWon");
let totalWagered = Libs.ResourcesLib.userRes("totalWagered");

gamePlayed.add(1);
gameWin.add(1);
totalWon.add(win);
totalWagered.add(game.bet);

// 📝 Save match history
let gameHistoryKey = "game_history_" + user.telegramid;
let history = Bot.getProperty(gameHistoryKey, []);
if (!history || !Array.isArray(history)) history = [];
history.push({
  game: "Pump", // 🎈
  bet: game.bet,
  guess: `${game.multiplier.toFixed(2)}x`,
  result: "Win",
  winnings: win,
  date: new Date().toISOString()
});
Bot.setProperty(gameHistoryKey, history, "json");

// 🪧 Alert Channel Short Notification
let alertChannel = Bot.getProp("alertChannel");
if (alertChannel) {
  Api.sendMessage({
    chat_id: alertChannel,
    text: `🏆 <a href='tg://user?id=${user.telegramid}'>${user.first_name || user.username || "User"}</a> just won <b>₹${win.toFixed(2)}</b> in 🎈 Pump`,
    parse_mode: "HTML"
  });
}

// 🔁 Play Again Button
let playAgainBtn = [[{ text: "🔁 Play Again", callback_data: "play_again_btn" }]];

Api.editMessageText({
  chat_id: request.message.chat.id,
  message_id: request.message.message_id,
  text: `💸 *Cashout Successful!*\n\nMultiplier: *${game.multiplier.toFixed(2)}x*\nWinnings: *₹${win.toFixed(2)}*`,
  parse_mode: "Markdown",
  reply_markup: { inline_keyboard: playAgainBtn }
});
