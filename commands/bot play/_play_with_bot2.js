/*CMD
  command: /play_with_bot2
  help: 
  need_reply: false
  auto_retry_time: 
  folder: bot play

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var paramsArray = params.split(" ");
var amount = paramsArray[0];
var target = paramsArray[1];
var balance = Libs.ResourcesLib.userRes("balance")
var gamePlayed = Libs.ResourcesLib.userRes("gamePlayed");
var totalWagered = Libs.ResourcesLib.userRes("totalWagered");

if (User.getProp("matchWithBot")) {
  Api.answerCallbackQuery({
      callback_query_id: request.id,
      text: "❌ You are already playing a match with bot",
      show_alert: true
    });
    return;
  }

if (amount > balance.value()) {
  Api.answerCallbackQuery({
      callback_query_id: request.id,
      text: "❌ You don't have enough balance",
      show_alert: true
    });
    return;
  }
  
  balance.add(-parseFloat(amount))

if (!amount || !target) {
  return Bot.sendMessage("Missing required parameters. Use `/dd <amount> <target>`.");
}

User.setProp({
  name: "matchWithBot",
  value: {
    target: parseInt(target),
    amount: parseFloat(amount),
    botScore: 0,
    userScore: 0,
    lastBotRoll: 0,
    lastUserRoll: 0
  }
});

// Bot rolls the dice first
Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "✅ Match started with bot",
    show_alert: false
  });
  Api.sendMessage({
    text: `<b>🎲 Match accepted!

Player 1:</> @${bot.name} (BOT)
<b>Player 2:</> <a href="tg://user?id=${user.telegramid}" >${user.first_name}</a>

Bot play first..`,
parse_mode: "html"
})
Api.sendDice({
  emoji: "🎲",
  on_result: "/play_with_bot3"
});
gamePlayed.add(1)
totalWagered.add(parseFloat(amount))

var mid = request.message.message_id
if (mid) {
  Api.deleteMessage({
    message_id: mid
  })
}
