/*CMD
  command: /pumpBoom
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

// Mark game as inactive
game.isActive = false;
Bot.setProperty(gameKey, game, "json");

// 🏦 House balance add (User lost)
let houseBalance = Libs.ResourcesLib.anotherChatRes("house_balance", "global");
houseBalance.add(game.bet);

// ➕ Add 4% Rakeback
let rakebackKey = "rakeback_" + user.telegramid;
let rakebackRes = Libs.ResourcesLib.userRes(rakebackKey);
let rakeback = +(game.bet * 0.04).toFixed(2);
rakebackRes.add(rakeback);

// ➕ Update stats
let gamePlayed = Libs.ResourcesLib.userRes("gamePlayed");
let gameLost = Libs.ResourcesLib.userRes("gameLost");
let totalWagered = Libs.ResourcesLib.userRes("totalWagered");

gamePlayed.add(1);
gameLost.add(1);
totalWagered.add(game.bet);

// Save loss history
let gameHistoryKey = "game_history_" + user.telegramid;
let history = Bot.getProperty(gameHistoryKey, []);
if (!history || !Array.isArray(history)) history = [];

let lossRecord = {
  game: "Pump", // 🎈
  bet: game.bet,
  guess: `${game.multiplier.toFixed(2)}x`,
  result: "Loss",
  winnings: 0,
  date: new Date().toISOString()
};

history.push(lossRecord);
Bot.setProperty(gameHistoryKey, history, "json");

// Notify user
Api.editMessageText({
  chat_id: request.message.chat.id,
  message_id: request.message.message_id,
  text: `💥 *Boom! Balloon Exploded*\n\n💵 Bet: *₹${game.bet.toFixed(2)}*\n📈 Final Multiplier: *${game.multiplier.toFixed(2)}x*\n\n❌ You lost everything!`,
  parse_mode: "Markdown",
  reply_markup: { inline_keyboard: [[{ text: "🔁 Play Again", callback_data: "play_again_btn" }]] }
});
