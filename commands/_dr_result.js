/*CMD
  command: /dr_result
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

let game = User.getProperty("dr_game");
if (!game) return;

let bet = game.bet;
let guess = game.guess;
let rolled = options.result.dice.value;

let balance = Libs.ResourcesLib.userRes("balance");
let totalWon = Libs.ResourcesLib.userRes("totalWon");
let gameWin = Libs.ResourcesLib.userRes("gameWin");
let houseBalance = Libs.ResourcesLib.anotherChatRes("house_balance", "global");

let win = 0;
let emoji = "❌";
let outcomeLine = "";
let multiplier = 0;

function getCustomMultiplier(pickCount) {
  if (pickCount === 1) return 5.76;
  if (pickCount === 2) return 2.88;
  if (pickCount === 3) return 1.92;
  if (pickCount === 4) return 1.44;
  if (pickCount === 5) return 1.15;
  return +(6 / pickCount).toFixed(2);
}

// 🎯 Guess Type Handling
if (typeof guess === "string") {
  let result = rolled <= 3 ? "low" : "high";
  outcomeLine = rolled <= 3 ? "1–3 (LOW)" : "4–6 (HIGH)";
  multiplier = 1.92;

  if (
    guess === result ||
    (guess === "odd" && rolled % 2 === 1) ||
    (guess === "even" && rolled % 2 === 0)
  ) {
    win = +(bet * multiplier).toFixed(2);
    emoji = "✅";
    balance.add(win);
    gameWin.add(1);
    totalWon.add(win);
    houseBalance.remove(win);
  } else {
    houseBalance.add(bet);
  }
}
else if (typeof guess === "number") {
  outcomeLine = `Guessed: ${guess}`;
  multiplier = 5.76;

  if (rolled === guess) {
    win = +(bet * multiplier).toFixed(2);
    emoji = "✅";
    balance.add(win);
    gameWin.add(1);
    totalWon.add(win);
    houseBalance.remove(win);
  } else {
    houseBalance.add(bet);
  }
}
else if (Array.isArray(guess)) {
  outcomeLine = `[${guess.join(", ")}]`;
  let count = guess.length;
  multiplier = getCustomMultiplier(count);

  if (guess.includes(rolled)) {
    win = +(bet * multiplier).toFixed(2);
    emoji = "✅";
    balance.add(win);
    gameWin.add(1);
    totalWon.add(win);
    houseBalance.remove(win);
  } else {
    houseBalance.add(bet);
  }
}

// 📜 Save History
let gameHistoryKey = "game_history_" + user.telegramid;
let history = Bot.getProperty(gameHistoryKey) || [];
history.push({
  game: "Dice Roulette",
  bet: bet,
  guess: guess,
  rolled: rolled,
  result: win > 0 ? "Win" : "Loss",
  winnings: win,
  date: new Date().toISOString()
});
Bot.setProperty(gameHistoryKey, history, "json");

// 🧹 Clear session
User.setProperty("dr_game", null);

// 📢 Result Message (No Back button)
let payoutText = win > 0 ? `₹${bet.toFixed(2)} → ₹${win.toFixed(2)}` : `₹${bet.toFixed(2)} → ₹0.00`;
let userTag = `<a href="tg://user?id=${user.telegramid}">${user.first_name}</a>`;

let msg = `🔮 <b>Predict</b>\n\n` +
          `👤 ${userTag}\n` +
          `Outcome: <b>${outcomeLine}</b>\n` +
          `Multiplier: <b>${multiplier}x</b>\n` +
          `Bet: <b>${payoutText}</b>\n\n` +
          `🎲 Rolled value: <b>${rolled} ${emoji}</b>`;

Api.sendMessage({
  chat_id: chat.chatid,
  text: msg,
  parse_mode: "HTML",
  reply_to_message_id: options.result.message_id
});

// 🚀 Alert Channel (only for wins)
let alertChannel = "@DarkCasinowins";  // change this to your channel
if (win > 0 && alertChannel) {
  Api.sendMessage({
    chat_id: alertChannel,
    text: `🏆 <b>${user.first_name}</b> just won <b>₹${win.toFixed(2)}</b> in 🎲 Dice Roulette`,
    parse_mode: "HTML"
  });
}
