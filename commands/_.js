/*CMD
  command: *
  help: 
  need_reply: false
  auto_retry_time: 400
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// Two-Player Dice / Emoji Game (INR Version)

var alertChannel = Bot.getProp("alertChannel");

var currentMatch = User.getProperty("currentMatch");
if (!currentMatch) return;

var data = currentMatch.split("-•");
for (var i = 0; i < 12; i++) if (!data[i]) data[i] = "";

var [player1, player2, player1name, player2name, betAmount, totalRounds, p1Win, p2Win, p1Last, p2Last, currentDicePlayer, expectedEmoji] = data;
p1Win = parseInt(p1Win) || 0;
p2Win = parseInt(p2Win) || 0;
betAmount = parseFloat(betAmount);
totalRounds = parseInt(totalRounds);
expectedEmoji = (expectedEmoji || "").trim() || null;

var betAdsBal = betAmount * 2;
var betFees = +(betAmount * 0.1).toFixed(2);   // 10% fees
var prize = +(betAdsBal - betFees).toFixed(2); // Winning prize
var currentPlay = currentDicePlayer === "1" ? player1 : player2;
var validEmojis = ["🎲", "🎳", "🎯", "🏀", "⚽"];

// ❌ Not player's turn
if (request.dice && request.from.id.toString() !== currentPlay.toString()) {
  return Api.sendMessage({ 
    text: "❌ Sorry, it's not your turn!", 
    reply_to_message_id: request.message_id 
  });
}

if (request.dice) {
  var diceEmoji = request.dice.emoji;

  // Emoji lock
  if (!expectedEmoji) {
    if (!validEmojis.includes(diceEmoji)) {
      return Api.sendMessage({
        text: "❌ Invalid emoji! Only 🎲, 🎳, 🎯, 🏀, ⚽ allowed.",
        reply_to_message_id: request.message_id
      });
    }
    expectedEmoji = diceEmoji;
    User.setProperty({ name: "matchEmoji", value: expectedEmoji, type: "string", user_telegramid: player1 });
    User.setProperty({ name: "matchEmoji", value: expectedEmoji, type: "string", user_telegramid: player2 });
  } else if (diceEmoji !== expectedEmoji) {
    return Api.sendMessage({
      text: `❌ Wrong emoji! Please send: ${expectedEmoji}`,
      parse_mode: "HTML",
      reply_to_message_id: request.message_id
    });
  }
}

// ✅ Process Game Turn
if (request.dice && validEmojis.includes(request.dice.emoji)) {
  var diceValue = request.dice.value;
  var gameType = diceEmoji === "🎳" ? "Bowling" :
                 diceEmoji === "🎯" ? "Darts" :
                 diceEmoji === "🏀" ? "Basketball" :
                 diceEmoji === "⚽" ? "Football" : "Dice";

  expectedEmoji = expectedEmoji || diceEmoji;

  if (request.from.id.toString() === currentPlay.toString()) {

    if (currentDicePlayer === "1") {
      // Player 1 rolled
      var matchValue = `${player1}-•${player2}-•${player1name}-•${player2name}-•${betAmount}-•${totalRounds}-•${p1Win}-•${p2Win}-•${diceValue}-•${p2Last}-•2-•${expectedEmoji}`;
      User.setProperty({ name: "currentMatch", value: matchValue, user_telegramid: player1 });
      User.setProperty({ name: "currentMatch", value: matchValue, user_telegramid: player2 });

      Api.sendMessage({
        text: `<b><a href='tg://user?id=${player2}'>${player2name}</a></b>, your turn!`,
        parse_mode: "HTML",
        reply_to_message_id: request.message_id
      });

    } else {
      // Player 2 rolled → compare
      if (parseFloat(p1Last) > parseFloat(diceValue)) p1Win++;
      if (parseFloat(p1Last) < parseFloat(diceValue)) p2Win++;

      function saveHistory(userId, result) {
        let key = "game_history_" + userId;
        let history = Bot.getProperty(key, []);
        history.push({
          game: gameType,
          result: result,
          bet: betAmount,
          date: new Date().toISOString()
        });
        Bot.setProperty(key, history, "json");
      }

      // ✅ Rakeback
      let rake = +(betAmount * 0.04).toFixed(2);
      Libs.ResourcesLib.anotherUserRes("rakeback_" + player1, player1).add(rake);
      Libs.ResourcesLib.anotherUserRes("rakeback_" + player2, player2).add(rake);

      function declareWinner(winner, loser, winnerName, loserName) {
        Libs.ResourcesLib.anotherUserRes("balance", winner).add(prize);

        // ✅ House Balance logic (fees → housebal)
        var houseBalance = Libs.ResourcesLib.anotherChatRes("house_balance", "global");
        houseBalance.add(betFees);

        Libs.ResourcesLib.anotherUserRes("gamePlayed", winner).add(1);
        Libs.ResourcesLib.anotherUserRes("gameWin", winner).add(1);
        Libs.ResourcesLib.anotherUserRes("totalWagered", winner).add(betAmount);
        Libs.ResourcesLib.anotherUserRes("totalWon", winner).add(betAdsBal);

        Libs.ResourcesLib.anotherUserRes("gamePlayed", loser).add(1);
        Libs.ResourcesLib.anotherUserRes("totalWagered", loser).add(betAmount);

        saveHistory(winner, "win");
        saveHistory(loser, "lose");

        Api.sendMessage({
          text: `<b>🏆 Game over!</b>\n\n<b>Score</b>\n${player1name}: ${p1Win}\n${player2name}: ${p2Win}\n\n🎉 Congratulations <a href='tg://user?id=${winner}'>${winnerName}</a>! You won <b>₹${prize}</b>`,
          parse_mode: "HTML",
          reply_to_message_id: request.message_id
        });

        if (alertChannel) {
          Api.sendMessage({
            chat_id: alertChannel,
            text: `🏆 <a href='tg://user?id=${winner}'>${winnerName}</a> just won <b>₹${prize}</b> in ${gameType} ${expectedEmoji}!`,
            parse_mode: "HTML"
          });
        }

        User.setProperty({ name: "currentMatch", value: null, user_telegramid: player1 });
        User.setProperty({ name: "currentMatch", value: null, user_telegramid: player2 });
        Bot.setProp(player1, "not-playing");
        Bot.setProp(player2, "not-playing");
      }

      if (p1Win === totalRounds) { declareWinner(player1, player2, player1name, player2name); return; }
      if (p2Win === totalRounds) { declareWinner(player2, player1, player2name, player1name); return; }

      // Continue → Player 1's turn
      var newMatchValue = `${player1}-•${player2}-•${player1name}-•${player2name}-•${betAmount}-•${totalRounds}-•${p1Win}-•${p2Win}-•0-•0-•1-•${expectedEmoji}`;
      User.setProperty({ name: "currentMatch", value: newMatchValue, user_telegramid: player1 });
      User.setProperty({ name: "currentMatch", value: newMatchValue, user_telegramid: player2 });

      Api.sendMessage({
        text: `<b>Score</b>\n\n${player1name}: ${p1Win}\n${player2name}: ${p2Win}\n\n<b><a href='tg://user?id=${player1}'>${player1name}</a></b>, your turn!`,
        parse_mode: "HTML",
        reply_to_message_id: request.message_id
      });
    }
  }
}
