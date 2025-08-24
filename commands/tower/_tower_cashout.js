/*CMD
  command: /tower_cashout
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

// 🔹 Command: /tower_cashout

// ✅ Protect: Only game owner can cash out
let stored = Bot.getProperty("tower_data");
let active = Bot.getProperty("tower_active");

if (active && stored && stored.owner_id !== user.telegramid) {
  return Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Not your game.",
    show_alert: false
  });
}

// ✅ Check active game
if (!User.getProperty("tower_active")) {
  return Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ No active game to cash out.",
    show_alert: false
  });
}

// ✅ Ensure user climbed at least 1 tile
if (!User.getProperty("tower_can_cashout")) {
  return Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "⚠️ You need to climb at least 1 tile before cashing out.",
    show_alert: false
  });
}

let bet = User.getProperty("tower_bet") || 1.00;
let multiplier = User.getProperty("tower_multiplier") || 1.0;
let payout = +(bet * multiplier).toFixed(2);

// ✅ Balances
let balance = Libs.ResourcesLib.userRes("balance");
let housebal = Libs.ResourcesLib.anotherChatRes("house_balance", "global");

// ✅ Add winnings to user balance
balance.add(payout);

// ✅ House balance logic (only profit decrease)
let profit = payout - bet;
if (profit > 0) {
  housebal.remove(profit);
}

// ✅ Update user stats
let gamesPlayed = Libs.ResourcesLib.anotherUserRes("gamePlayed", user.telegramid);
let gameWin = Libs.ResourcesLib.anotherUserRes("gameWin", user.telegramid);
let totalWagered = Libs.ResourcesLib.anotherUserRes("totalWagered", user.telegramid);
let totalWon = Libs.ResourcesLib.anotherUserRes("totalWon", user.telegramid);

gamesPlayed.add(1);
gameWin.add(1);
totalWagered.add(bet);
totalWon.add(payout);

// ✅ Save match history (WIN LOG)
let gameHistoryKey = "game_history_" + user.telegramid;
let history = Bot.getProperty(gameHistoryKey, []);
if (!history) history = [];
history.push({
  game: "Tower",
  bet: bet,
  payout: payout,
  multiplier: multiplier,
  result: "Win",
  date: new Date().toISOString().split("T")[0]
});
if (history.length > 50) {
  history.shift();
}
Bot.setProperty(gameHistoryKey, history, "json");

// ✅ Alert Channel on big wins
let alertChannel = Bot.getProperty("alertChannel");
let userName = user.first_name || user.username || "Player";
if (alertChannel && payout >= 0.01) {
  Api.sendMessage({
    chat_id: alertChannel,
    text:
`🏆 *${userName}* just won *₹${payout.toFixed(2)}* in 🐒 *Monkey Tower*`,
    parse_mode: "Markdown"
  });
}

// ✅ Reset user game data
User.setProperty("tower_active", false, "bool");
User.setProperty("tower_level", 0, "integer");
User.setProperty("tower_multiplier", 1.0, "float");
User.setProperty("tower_opened", JSON.stringify([]), "json");
User.setProperty("tower_can_cashout", false, "bool");

// ✅ Reset global lock
Bot.setProperty("tower_active", false, "bool");
Bot.setProperty("tower_data", {}, "json");

// ✅ Display message
let messageText = `🐒 *Monkey Tower*\n\n🎉 Cashed out: *₹${payout.toFixed(2)}*\nMultiplier: *${multiplier.toFixed(2)}x*`;

Api.editMessageText({
  chat_id: chat.chatid,
  message_id: request.message.message_id,
  text: messageText,
  parse_mode: "Markdown"
});
