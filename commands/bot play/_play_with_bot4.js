/*CMD
  command: /play_with_bot4
  help: 
  need_reply: true
  auto_retry_time: 
  folder: bot play

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// /play_with_bot4

var json = request;
var balance = Libs.ResourcesLib.userRes("balance");
var totalWagered = Libs.ResourcesLib.userRes("totalWagered");
var totalWon = Libs.ResourcesLib.userRes("totalWon");
var gameWin = Libs.ResourcesLib.userRes("gameWin");
var alertChannel = Bot.getProp("alertChannel");

// Global house balance
var houseBalance = Libs.ResourcesLib.anotherChatRes("house_balance", "global");

if (!json.dice) {
  Bot.sendMessage("🎲 Send a dice to play!");
  Bot.runCommand("/play_with_bot4");
  return;
}

var matchData = User.getProp("matchWithBot");
if (!matchData) {
  Bot.sendMessage("❌ No active match found. Start a new game.");
  return;
}

var userRoll = json.dice.value;
var botRoll = matchData.lastBotRoll;

// Update scores
if (userRoll > botRoll) {
  matchData.userScore += 1;
} else if (userRoll < botRoll) {
  matchData.botScore += 1;
}

User.setProp("matchWithBot", matchData);

// 🎯 Check if game over
if (matchData.userScore >= matchData.target || matchData.botScore >= matchData.target) {
  let userTag = `<a href="tg://user?id=${user.telegramid}">${user.first_name}</a>`;
  let bet = matchData.amount;
  let winAmount = bet * 1.9;   // payout
  let resultText = "";

  if (matchData.userScore > matchData.botScore) {
    // ✅ User wins → House loses profit part only (90% of bet)
    resultText =
`<b>🏆 Game Over!</b>

<b>Score</b>  
${user.first_name}: ${matchData.userScore}  
Bot: ${matchData.botScore}  

🎉 Congratulations, ${user.first_name}!  
You won <b>₹${winAmount.toFixed(2)}</b>!`;

    balance.add(winAmount);
    gameWin.add(1);
    totalWon.add(winAmount);

    // 🏦 House balance decreases (only profit part, bet*0.9)
    houseBalance.add(-(bet * 0.9));

    if (alertChannel) {
      Api.sendMessage({
        chat_id: alertChannel,
        text: `🏆 ${userTag} just won <b>₹${winAmount.toFixed(2)}</b> in 🎲 Dice`,
        parse_mode: "HTML"
      });
    }

  } else {
    // 🤖 Bot wins → House gains FULL bet amount (100%)
    resultText =
`<b>🏆 Game Over!</b>

<b>Score</b>  
${user.first_name}: ${matchData.userScore}  
Bot: ${matchData.botScore}  

🤖 <b>Bot</b> wins <b>₹${winAmount.toFixed(2)}</b>!`;

    // 🏦 House balance increases FULL bet
    houseBalance.add(bet);
  }

  Api.sendMessage({
    text: resultText,
    parse_mode: "HTML",
    reply_to_message_id: json.message_id
  });

  // Save game history
  let gameHistoryKey = "game_history_" + user.telegramid;
  let history = Bot.getProperty(gameHistoryKey) || [];
  history.push({
    game: "Dice",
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

// ✅ Show updated score (before bot’s turn)
let scoreText =
`<b>Score</b>  

${user.first_name}: ${matchData.userScore}  
Bot: ${matchData.botScore}  

<b>Bot</b>, your turn!`;

Api.sendMessage({
  text: scoreText,
  parse_mode: "HTML",
  reply_to_message_id: json.message_id
});

// 🔄 Bot rolls dice
Api.sendDice({
  emoji: "🎲",
  on_result: "/play_with_bot3"
});
