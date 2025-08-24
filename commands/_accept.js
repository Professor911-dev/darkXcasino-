/*CMD
  command: /accept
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

var botUser = User.getProperty("botUser");
var data = params.split("-•");
var matchMaker = data[0];  // telegramid of match creator

var matchStatus = Bot.getProp(matchMaker);

// ✅ Match maker already in another match
if (matchStatus === "playing") {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "😳 This match can't be accepted currently, the match maker is active on another match.",
    show_alert: true
  });
  return;
}

// ✅ Acceptor must have started bot
if (!botUser) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "⚠️ Before accepting the match, you need to start the bot in DM.",
    show_alert: true
  });
  return;
}

// ✅ Acceptor already in another match
var currentMatch = User.getProperty("currentMatch");
if (currentMatch) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "⚠️ You are already playing another match. If not, contact the admins.",
    show_alert: true
  });
  return;
}

// ✅ Cannot accept your own match
if ("" + user.telegramid + "" === matchMaker) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "🚫 You can't accept your own match!",
    show_alert: true
  });
  return;
}

// ✅ Check balance of acceptor
var balance = Libs.ResourcesLib.userRes("balance");
var betAmount = parseFloat(data[2]);
if (betAmount > balance.value()) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ You don't have enough balance to play this match.",
    show_alert: true
  });
  return;
}

// ✅ Check balance of match maker
var anBal = Libs.ResourcesLib.anotherUserRes("balance", parseFloat(matchMaker));
if (betAmount > anBal.value()) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Match creator doesn't have enough balance.",
    show_alert: true
  });
  return;
}

// ✅ Deduct balances from both players
balance.add(-betAmount);
anBal.add(-betAmount);

// ✅ Set both users to 'playing'
Bot.setProp(user.telegramid, "playing");
Bot.setProp(matchMaker, "playing");

// ✅ Lock match emoji for both players
var matchEmoji = "🎲"; // Dice game
User.setProperty({
  name: "matchEmoji",
  value: matchEmoji,
  type: "string",
  user_telegramid: user.telegramid
});
User.setProperty({
  name: "matchEmoji",
  value: matchEmoji,
  type: "string",
  user_telegramid: matchMaker
});

// ✅ Create match state: player1 = match maker, player2 = acceptor
let matchData = `${matchMaker}-•${user.telegramid}-•${data[1]}-•${user.first_name}-•${data[2]}-•${data[3]}-•0-•0-•0-•0-•1`;

User.setProperty({
  name: "currentMatch",
  value: matchData,
  type: "string",
  user_telegramid: user.telegramid
});
User.setProperty({
  name: "currentMatch",
  value: matchData,
  type: "string",
  user_telegramid: matchMaker
});

// ✅ Delete match request message
if (request.data) {
  var message_id = request.message.message_id;
  var chat_id = request.message.chat.id;

  Api.deleteMessage({
    chat_id: chat_id,
    message_id: message_id
  });
}

// ✅ Send Match Accepted message
Api.sendMessage({
  chat_id: request.message.chat.id,
  text:
    "<b>🎲 Match accepted!</b>\n\n" +
    "Player 1: <a href='tg://user?id=" + matchMaker + "'>" + data[1] + "</a>\n" +
    "Player 2: <a href='tg://user?id=" + user.telegramid + "'>" + user.first_name + "</a>\n\n" +
    "<b>" + data[1] + "</b>, your turn! To start, send a dice emoji: " + matchEmoji,
  parse_mode: "HTML"
});
