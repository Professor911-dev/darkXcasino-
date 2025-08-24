/*CMD
  command: /limbo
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

// CMD: /limbo
function escapeMarkdown(text) {
  return text.replace(/[_*[\]()~>#+\-=|{}.!]/g, "\\$&");
}

// User balance
let balance = Libs.ResourcesLib.userRes("balance");
let housebal = Libs.ResourcesLib.anotherChatRes("house_balance", "global");

// Stats resources
let gamesPlayed = Libs.ResourcesLib.userRes("gamePlayed");
let gameWin = Libs.ResourcesLib.userRes("gameWin");
let totalWagered = Libs.ResourcesLib.userRes("totalWagered");
let totalWon = Libs.ResourcesLib.userRes("totalWon");

// Minimum & Maximum bet
let minBet = 5;
let maxBet = 2000;

// Parse command
let raw = params ? params.trim() : "";
let userName = escapeMarkdown(user.first_name || user.username || "Player");
let alertChannel = Bot.getProp("alertChannel");

if (!raw) {
  return Api.sendMessage({
    chat_id: chat.chatid,
    text: `⚡ *Limbo Game*\n\nUse: /limbo <amount> <multiplier>\n\nExamples:\n/limbo 50 2\n/limbo all 3\n/limbo half 10\n\n💡 Minimum Bet: ₹${minBet}\n💡 Maximum Bet: ₹${maxBet}\n💡 Minimum Multiplier: 1.01x`,
    parse_mode: "Markdown",
    reply_to_message_id: request.message_id
  });
}

let args = raw.split(" ");
let betInput = args[0].toLowerCase();
let targetMultiplier = parseFloat(args[1]);

if (isNaN(targetMultiplier) || targetMultiplier < 1.01) {
  return Api.sendMessage({
    text: "❌ Minimum multiplier is 1.01x",
    parse_mode: "HTML",
    reply_to_message_id: request.message_id
  });
}

// Bet amount
let bet = 0;
if (betInput === "half") {
  bet = balance.value() / 2;
} else if (betInput === "all") {
  bet = balance.value();
} else {
  bet = parseFloat(betInput);
}

if (isNaN(bet) || bet < minBet) {
  return Api.sendMessage({ text: `❌ Minimum bet is ₹${minBet}`, reply_to_message_id: request.message_id });
}
if (bet > maxBet) {
  return Api.sendMessage({ text: `❌ Maximum bet is ₹${maxBet}`, reply_to_message_id: request.message_id });
}
if (balance.value() < bet) {
  return Api.sendMessage({ text: `❌ Not enough balance`, reply_to_message_id: request.message_id });
}

// Deduct bet
balance.remove(bet);

// Stats update
gamesPlayed.add(1);
totalWagered.add(bet);

// Limbo crash formula (original)
let crashPoint = +(1 / Math.random()).toFixed(2);

// Win / Loss check
let isWin = crashPoint >= targetMultiplier;

// Payout
let payout = 0;
if (isWin) {
  payout = +(bet * targetMultiplier).toFixed(2);
  balance.add(payout);

  // House loses only profit
  let profit = payout - bet;
  if (profit > 0) {
    housebal.remove(profit);
  }

  // Stats
  gameWin.add(1);
  totalWon.add(payout);

  // Win alert channel
  if (alertChannel) {
    Api.sendMessage({
      chat_id: alertChannel,
      text: `🏆 <b>${userName}</b> just won <b>₹${payout.toFixed(2)}</b> in ⚡ Limbo`,
      parse_mode: "HTML"
    });
  }
} else {
  housebal.add(bet);
}

// Result message
let resultText = `⚡ <b>Limbo Game</b>\n\n` +
  `₹${bet.toFixed(2)} → ₹${(bet * targetMultiplier).toFixed(2)} (${targetMultiplier.toFixed(2)}x)\n\n` +
  `Multiplier: <b>${crashPoint.toFixed(2)}x</b> ${isWin ? "✅" : "❌"}`;

// Save to history
let gameHistoryKey = "game_history_" + user.telegramid;
let history = Bot.getProperty(gameHistoryKey, []);
if (!history) history = [];
history.push({
  game: "Limbo",
  bet: bet,
  targetMultiplier: targetMultiplier,
  roll: crashPoint,
  result: isWin ? "Win" : "Loss",
  payout: payout,
  date: new Date().toISOString()
});
Bot.setProperty(gameHistoryKey, history, "json");

// Send result
Api.sendMessage({
  chat_id: chat.chatid,
  text: resultText,
  parse_mode: "HTML",
  reply_to_message_id: request.message_id
});
