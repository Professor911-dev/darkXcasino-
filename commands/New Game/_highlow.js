/*CMD
  command: /highlow
  help: 
  need_reply: false
  auto_retry_time: 
  folder: New Game

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

function escapeMarkdown(text) {
  return text.replace(/[_*[\]()~>#+\-=|{}.!]/g, "\\$&");
}

let balance = Libs.ResourcesLib.userRes("balance");
let minBet = 5;
let houseBalance = Libs.ResourcesLib.anotherChatRes("house_balance", "global");

let rawParams = params ? params.trim() : "";
let userName = escapeMarkdown(user.first_name || user.username || "Player");
let alertChannel = Bot.getProp("alertChannel");

if (!rawParams || rawParams.split(" ").length < 2) {
  return Api.sendMessage({
    text:
`🚀 *Play Highlow*

To play, type:
/highlow <amount> <high/low>

*Examples*:
/highlow 100 high
/highlow half low
/highlow all high`,
    parse_mode: "Markdown",
    reply_to_message_id: request.message_id
  });
}

let parts = rawParams.split(" ");
let betInput = parts[0].toLowerCase();
let guess = parts[1].toLowerCase();

let bet = 0;
if (betInput === "half") {
  bet = balance.value() / 2;
} else if (betInput === "all") {
  bet = balance.value();
} else {
  bet = parseFloat(betInput);
}

if (isNaN(bet) || bet < minBet) {
  return Api.sendMessage({
    text: `❌ Minimum bet is ₹${minBet.toFixed(2)}`,
    parse_mode: "HTML",
    reply_to_message_id: request.message_id
  });
}

if (balance.value() < bet) {
  return Api.sendMessage({
    text: `❌ <b>Not enough balance</b>\n\nYour balance: ₹${balance.value().toFixed(2)}\nBet amount: ₹${bet.toFixed(2)}`,
    parse_mode: "HTML",
    reply_to_message_id: request.message_id
  });
}

if (guess !== "high" && guess !== "low") {
  return Api.sendMessage({
    text: "❌ Guess must be either <b>high</b> or <b>low</b>.",
    parse_mode: "HTML",
    reply_to_message_id: request.message_id
  });
}

// Deduct balance
balance.remove(bet);

// ✅ Rakeback (based on VIP)
let vip = User.getProperty("vipLevel") || "🚫 None";
let rakePercent = {
  "🚫 None": 0.02,
  "🥉 Bronze": 0.03,
  "🥈 Silver": 0.04,
  "🥇 Gold": 0.05,
  "💎 Diamond": 0.06,
}[vip] || 0.02;

let rakeback = +(bet * rakePercent).toFixed(2);
Libs.ResourcesLib.userRes("rakeback").add(rakeback);

// Stats
let gamesPlayed = Libs.ResourcesLib.anotherUserRes("gamePlayed", user.telegramid);
let gameWin = Libs.ResourcesLib.anotherUserRes("gameWin", user.telegramid);
let totalWagered = Libs.ResourcesLib.anotherUserRes("totalWagered", user.telegramid);
let totalWon = Libs.ResourcesLib.anotherUserRes("totalWon", user.telegramid);

gamesPlayed.add(1);
totalWagered.add(bet);

// Game logic
let number = Math.floor(Math.random() * 100) + 1;
let result = number <= 50 ? "low" : "high";
let win = 0;

let gameHistoryKey = "game_history_" + user.telegramid;
let history = Bot.getProperty(gameHistoryKey, []) || [];

if (guess === result) {
  win = +(bet * 1.8).toFixed(2);
  balance.add(win);
  gameWin.add(1);
  totalWon.add(win);

  // ✅ House balance se sirf profit cut hoga
  let profit = win - bet;
  houseBalance.remove(profit);

  history.push({
    game: "Highlow",
    bet: bet,
    guess: guess,
    number: number,
    result: "Win",
    winnings: win,
    date: new Date().toISOString()
  });

  // ✅ ALERT
  if (alertChannel) {
    Api.sendMessage({
      chat_id: alertChannel,
      text: `🏆 <b>${userName}</b> just won <b>₹${win.toFixed(2)}</b> in 🚀 Highlow`,
      parse_mode: "HTML"
    });
  }

  Api.sendMessage({
    text:
`🏆 <b>Game Over!</b>

<b>Number:</b> ${number} (${result.toUpperCase()})
<b>You guessed:</b> ${guess.toUpperCase()} ✅

🎉 <b>${userName}</b>, won <b>₹${win.toFixed(2)}</b>!`,
    parse_mode: "HTML",
    reply_to_message_id: request.message_id
  });

} else {
  // ✅ Loss par pura bet house balance me add hoga
  houseBalance.add(bet);

  history.push({
    game: "Highlow",
    bet: bet,
    guess: guess,
    number: number,
    result: "Loss",
    winnings: 0,
    date: new Date().toISOString()
  });

  Api.sendMessage({
    text:
`🏆 <b>Game Over!</b>

<b>Number:</b> ${number} (${result.toUpperCase()})
<b>You guessed:</b> ${guess.toUpperCase()} ❌

You lost <b>₹${bet.toFixed(2)}</b>. Better luck next time!`,
    parse_mode: "HTML",
    reply_to_message_id: request.message_id
  });
}

Bot.setProperty(gameHistoryKey, history, "json");
