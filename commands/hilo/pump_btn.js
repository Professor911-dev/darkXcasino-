/*CMD
  command: pump_btn
  help: 
  need_reply: false
  auto_retry_time: 
  folder: hilo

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

if (!game.isActive) {
  return Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Game already over!",
    show_alert: true
  });
}

// Determine burst chance based on multiplier
let multiplier = game.multiplier;
let burstChance = 0;

if (multiplier < 1.5) {
  burstChance = 0.20; // 80% safe
} else if (multiplier < 2.5) {
  burstChance = 0.35; // 65% safe
} else if (multiplier < 3.5) {
  burstChance = 0.50; // 50% safe
} else if (multiplier < 4.5) {
  burstChance = 0.60; // 40% safe
} else {
  burstChance = 0.75; // 25% safe
}

let randomValue = Math.random(); // 0 to 1

if (randomValue < burstChance) {
  // 🎈 Balloon burst
  game.isActive = false;
  Bot.setProperty(gameKey, game, "json");

  // 🏦 House Balance add (User lost bet)
  let houseBalance = Libs.ResourcesLib.anotherChatRes("house_balance", "global");
  houseBalance.add(game.bet);

  // ➕ 4% Rakeback
  let rakebackKey = "rakeback_" + user.telegramid;
  let rakebackRes = Libs.ResourcesLib.userRes(rakebackKey);
  let rakeback = +(game.bet * 0.04).toFixed(2);
  rakebackRes.add(rakeback);

  // 📊 Update stats
  let gamePlayed = Libs.ResourcesLib.userRes("gamePlayed");
  let gameLost = Libs.ResourcesLib.userRes("gameLost");
  let totalWagered = Libs.ResourcesLib.userRes("totalWagered");

  gamePlayed.add(1);
  gameLost.add(1);
  totalWagered.add(game.bet);

  // 📝 Save loss history
  let gameHistoryKey = "game_history_" + user.telegramid;
  let history = Bot.getProperty(gameHistoryKey, []);
  if (!history || !Array.isArray(history)) history = [];

  history.push({
    game: "Pump", // 🎈
    bet: game.bet,
    guess: `${multiplier.toFixed(2)}x`,
    result: "Loss",
    winnings: 0,
    date: new Date().toISOString()
  });
  Bot.setProperty(gameHistoryKey, history, "json");

  // 🔁 Play again button
  let playAgainBtn = [[{ text: "🔁 Play Again", callback_data: "play_again_btn" }]];

  return Api.editMessageText({
    chat_id: request.message.chat.id,
    message_id: request.message.message_id,
    text: `💥 *Boom! Balloon Burst!*\n\n📈Multiplier: *${multiplier.toFixed(2)}x*\n❌ You lost *₹${game.bet.toFixed(2)}*!`,
    parse_mode: "Markdown",
    reply_markup: { inline_keyboard: playAgainBtn }
  });

} else {
  // ✅ Safe pump
  game.multiplier += 0.10;
  Bot.setProperty(gameKey, game, "json");

  let buttons = [
    [{ text: "🎈 Pump", callback_data: "pump_btn" }, { text: "💸 Cashout", callback_data: "cashout_btn" }]
  ];

  return Api.editMessageText({
    chat_id: request.message.chat.id,
    message_id: request.message.message_id,
    text: `🎈 *Pump Balloon Game*\n\n💵 Bet: *₹${game.bet.toFixed(2)}*\n📈 Multiplier: *${game.multiplier.toFixed(2)}x*\n\nPump more or cash out?`,
    parse_mode: "Markdown",
    reply_markup: { inline_keyboard: buttons }
  });
}
