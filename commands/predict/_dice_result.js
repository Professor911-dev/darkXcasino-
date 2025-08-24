/*CMD
  command: /dice_result
  help: 
  need_reply: false
  auto_retry_time: 
  folder: predict

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let stored = User.getProperty("dice_pred");

if (!stored || !stored.selected || stored.selected.length == 0) {
  Api.sendMessage({
    chat_id: chat.chatid,
    text: "❌ Session expired. Please use /predict again.",
    parse_mode: "Markdown",
    reply_to_message_id: request.message ? request.message.message_id : undefined
  });
  return;
}

let bet = stored.bet || 1.00;
let balanceRes = Libs.ResourcesLib.userRes("balance");
let housebal = Libs.ResourcesLib.anotherChatRes("house_balance", "global");
let rolled = options.result.dice.value; // 1-6

let selected = stored.selected;
let win = selected.includes(rolled);

let multiplier = 1.00;
if (selected.length == 1) multiplier = 5.76;
else if (selected.length == 2) multiplier = 2.88;
else if (selected.length == 3) multiplier = 1.92;
else if (selected.length == 4) multiplier = 1.44;
else if (selected.length == 5) multiplier = 1.15;

// 📊 Stats
let gamesPlayed = Libs.ResourcesLib.anotherUserRes("gamePlayed", user.telegramid);
let gameWin = Libs.ResourcesLib.anotherUserRes("gameWin", user.telegramid);
let totalWagered = Libs.ResourcesLib.anotherUserRes("totalWagered", user.telegramid);
let totalWon = Libs.ResourcesLib.anotherUserRes("totalWon", user.telegramid);

gamesPlayed.add(1);
totalWagered.add(bet);

// 🪙 Rakeback
let rakebackKey = "rakeback_" + user.telegramid;
let rakebackRes = Libs.ResourcesLib.userRes(rakebackKey);
let rakeback = +(bet * 0.05).toFixed(2);
rakebackRes.add(rakeback);

let payout = 0;
let alertChannel = Bot.getProperty("alertChannel");

let reply_id = request.message ? request.message.message_id : undefined;

// ✅ Win / Lose Handling
if (win) {
  payout = +(bet * multiplier).toFixed(2);
  balanceRes.add(payout);
  gameWin.add(1);
  totalWon.add(payout);

  // 🏦 House se sirf net profit katega (payout - bet)
  housebal.add(-(payout - bet));

  Api.sendMessage({
    chat_id: chat.chatid,
    text: `🎉 You won *₹${payout.toFixed(2)}*!`,
    parse_mode: "Markdown",
    reply_to_message_id: reply_id
  });

  if (alertChannel) {
    Api.sendMessage({
      chat_id: alertChannel,
      text: `🏆 ${user.first_name || user.username || "Player"} just won ₹${payout.toFixed(2)} in 🎲 Predict`,
      parse_mode: "HTML"
    });
  }
} else {
  // ❌ User Lose → house ko full bet milega
  housebal.add(bet);

  Api.sendMessage({
    chat_id: chat.chatid,
    text: `❌ You lost *₹${bet.toFixed(2)}*!`,
    parse_mode: "Markdown",
    reply_to_message_id: reply_id
  });
}

// 🧾 Save History
let gameHistoryKey = "game_history_" + user.telegramid;
let history = Bot.getProperty(gameHistoryKey, []);
if (!history) history = [];
history.push({
  game: "Dice Roulette",
  bet: bet,
  selected: selected,
  rolled: rolled,
  multiplier: multiplier,
  result: win ? "Win" : "Loss",
  payout: payout,
  date: new Date().toISOString().split("T")[0]
});
Bot.setProperty(gameHistoryKey, history, "json");

// ✅ Auto reopen /predict safely with delay
Bot.run({
  command: "/gg",
  options: { lastBet: bet },
  wait: 2
});
