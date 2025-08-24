/*CMD
  command: /playball3
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Football

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// /playball3

var json = request;
var balance = Libs.ResourcesLib.userRes("balance");
var totalWagered = Libs.ResourcesLib.userRes("totalWagered");
var totalWon = Libs.ResourcesLib.userRes("totalWon");
var gameWin = Libs.ResourcesLib.userRes("gameWin");
var alertChannel = Bot.getProp("alertChannel");

// 🏦 Global house balance
var houseBalance = Libs.ResourcesLib.anotherChatRes("house_balance", "global");

if (!json.dice || json.dice.emoji !== "⚽") {
  Bot.sendMessage("⚽ Send a football emoji to play!");
  Bot.runCommand("/playball3");
  return;
}

var matchData = User.getProp("matchWithBot");
if (!matchData) {
  Bot.sendMessage("❌ No active match found. Start a new game.");
  return;
}

var lastUserRoll = json.dice.value;
matchData.lastUserRoll = lastUserRoll;

var lastBotRoll = matchData.lastBotRoll;

// 🔢 Update scores
if (lastUserRoll > lastBotRoll) {
  matchData.userScore += 1;
} else if (lastUserRoll < lastBotRoll) {
  matchData.botScore += 1;
}

// Save updated match data
User.setProp("matchWithBot", matchData);

// 🎯 Check game over
if (matchData.userScore >= matchData.target || matchData.botScore >= matchData.target) {
  let userTag = `<a href="tg://user?id=${user.telegramid}">${user.first_name}</a>`;
  let bet = matchData.amount;
  let winAmount = bet * 1.90;
  let resultText = "";

  if (matchData.userScore > matchData.botScore) {
    // ✅ User wins → house loses profit part only (90%)
    resultText =
`<b>🏆 Game Over!</b>

<b>Score:</b>
${user.first_name}: ${matchData.userScore}
Bot: ${matchData.botScore}

🎉 Congratulations ${user.first_name}, you won <b>₹${winAmount.toFixed(2)}</b>!`;

    balance.add(winAmount);
    gameWin.add(1);
    totalWon.add(winAmount);

    // 🏦 House balance decreases (profit part only)
    houseBalance.add(-(bet * 0.9));

    if (alertChannel) {
      Api.sendMessage({
        chat_id: alertChannel,
        text: `🏆 ${userTag} just won <b>₹${winAmount.toFixed(2)}</b> in ⚽ Football`,
        parse_mode: "html"
      });
    }

  } else {
    // 🤖 Bot wins → house gets full bet
    resultText =
`<b>🏆 Game Over!</b>

<b>Score:</b>
${user.first_name}: ${matchData.userScore}
Bot: ${matchData.botScore}

🤖 <b>Bot</b> won <b>₹${winAmount.toFixed(2)}</b>!`;

    houseBalance.add(bet);
  }

  Api.sendMessage({
    text: resultText,
    parse_mode: "html",
    reply_to_message_id: json.message_id
  });

  // 📝 Save game history
  let gameHistoryKey = "game_history_" + user.telegramid;
  let history = Bot.getProperty(gameHistoryKey) || [];
  history.push({
    game: "Football",
    bet: parseFloat(bet),
    result: matchData.userScore > matchData.botScore ? "Win" : "Lose",
    winnings: matchData.userScore > matchData.botScore ? winAmount : 0,
    date: new Date().toISOString()
  });
  Bot.setProperty(gameHistoryKey, history, "json");

  totalWagered.add(bet);
  User.setProp("matchWithBot", null);
  return;
}

// ✅ Show updated score before bot's turn
let scoreText =
`<b>⚽ Score:</b>

${user.first_name}: ${matchData.userScore}
Bot: ${matchData.botScore}

🤖 Bot's turn...`;

Api.sendMessage({
  text: scoreText,
  parse_mode: "html",
  reply_to_message_id: json.message_id
});

// 🔄 Let bot throw football dice
Api.sendDice({
  emoji: "⚽",
  on_result: "/playball2"
});
