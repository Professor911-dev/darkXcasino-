/*CMD
  command: /playbot_darts3
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Darts

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var json = request;
var balance = Libs.ResourcesLib.userRes("balance");
var totalWagered = Libs.ResourcesLib.userRes("totalWagered");
var totalWon = Libs.ResourcesLib.userRes("totalWon");
var gameWin = Libs.ResourcesLib.userRes("gameWin");
var alertChannel = Bot.getProp("alertChannel");
var currency = "₹";

// 🏦 Global house balance
var houseBalance = Libs.ResourcesLib.anotherChatRes("house_balance", "global");

// ✅ Ensure only darts emoji is accepted
if (!json.dice || json.dice.emoji !== "🎯") {
  Bot.sendMessage("🎯 Please send a darts emoji to continue!");
  Bot.runCommand("/playbot_darts3");
  return;
}

// ✅ Retrieve active match data
var matchData = User.getProperty("matchWithBot");
if (!matchData) {
  Bot.sendMessage("❌ No active match found. Start a new game.");
  return;
}

var lastUserRoll = json.dice.value;
matchData.lastUserRoll = lastUserRoll;

var lastBotRoll = matchData.lastBotRoll;

// 🎯 Update scores
if (lastUserRoll > lastBotRoll) {
  matchData.userScore += 1;
} else if (lastUserRoll < lastBotRoll) {
  matchData.botScore += 1;
}

// Save updated match state
User.setProperty("matchWithBot", matchData, "json");

// 🏁 Check if game is over
if (matchData.userScore >= matchData.target || matchData.botScore >= matchData.target) {
  let userTag = `<a href="tg://user?id=${user.telegramid}">${user.first_name}</a>`;
  let bet = matchData.amount;
  let winAmount = bet * 1.90;  // fixed multiplier
  let resultText = "";

  if (matchData.userScore > matchData.botScore) {
    // 🎉 User wins
    resultText = `
<b>🏆 Game Over!</b>

<b>Score:</b>
${user.first_name}: ${matchData.userScore}
Bot: ${matchData.botScore}

🎉 Congratulations ${user.first_name}, you won <b>${currency}${winAmount.toFixed(2)}</b>!`;

    balance.add(winAmount);
    gameWin.add(1);
    totalWon.add(winAmount);

    // 🏦 House loses only profit part (0.9x bet)
    houseBalance.add(-(bet * 0.9));

    if (alertChannel) {
      Api.sendMessage({
        chat_id: alertChannel,
        text: `🏆 ${userTag} just won <b>${currency}${winAmount.toFixed(2)}</b> in 🎯 Darts`,
        parse_mode: "HTML"
      });
    }

  } else {
    // 🤖 Bot wins
    resultText = `
<b>🏆 Game Over!</b>

<b>Score:</b>
${user.first_name}: ${matchData.userScore}
Bot: ${matchData.botScore}

🤖 <b>Bot</b> won this match! Better luck next time.`;

    // 🏦 House gets full bet
    houseBalance.add(bet);
  }

  Api.sendMessage({
    text: resultText,
    parse_mode: "HTML",
    reply_to_message_id: json.message_id
  });

  // 📜 Save game history
  let gameHistoryKey = "game_history_" + user.telegramid;
  let history = Bot.getProperty(gameHistoryKey) || [];
  history.push({
    game: "Darts",
    bet: parseFloat(bet),
    result: matchData.userScore > matchData.botScore ? "Win" : "Lose",
    winnings: matchData.userScore > matchData.botScore ? winAmount : 0,
    date: new Date().toISOString()
  });
  Bot.setProperty(gameHistoryKey, history, "json");

  totalWagered.add(bet);
  User.setProperty("matchWithBot", null, "json");
  return;
}

// 🟢 Show current score before bot's turn
let scoreText = `
<b>🎯 Current Score:</b>

${user.first_name}: ${matchData.userScore}
Bot: ${matchData.botScore}

🤖 Bot's turn...`;

Api.sendMessage({
  text: scoreText,
  parse_mode: "HTML",
  reply_to_message_id: json.message_id
});

// 🔄 Bot throws darts
Api.sendDice({
  emoji: "🎯",
  on_result: "/playbot_darts2"
});
