/*CMD
  command: /accept_basketball
  help: 
  need_reply: false
  auto_retry_time: 
  folder: basket

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var botUser = User.getProperty("botUser");
var data = params.split("-•");
var matchMaker = data[0];

var matchStatus = Bot.getProp(matchMaker);

if (matchStatus === "playing") {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "😳 This match can't be accepted currently, the match maker is active on another match.",
    show_alert: true
  });
  return;
}

if (!botUser) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "⚠️ Before accepting the match, you need to start the bot in DM.",
    show_alert: true
  });
  return;
}

var currentMatch = User.getProperty("currentMatch");
if (currentMatch) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "⚠️ You are already playing another match. If not, contact the admins.",
    show_alert: true
  });
  return;
}

if ("" + user.telegramid + "" === data[0]) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "You can't accept your own match",
    show_alert: true
  });
  return;
}

var balance = Libs.ResourcesLib.userRes("balance");
if (parseFloat(data[2]) > balance.value().toFixed(2)) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ You don't have enough balance to play this match",
    show_alert: true
  });
  return;
}

var anBal = Libs.ResourcesLib.anotherUserRes("balance", parseFloat(data[0]));
if (parseFloat(data[2]) > anBal.value().toFixed(2)) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Another player doesn't have enough balance",
    show_alert: true
  });
  return;
}

balance.add(-parseFloat(data[2]));
anBal.add(-parseFloat(data[2]));

Bot.setProp(user.telegramid, "playing");
Bot.setProp(data[0], "playing");

// **Yahan match emoji set kar do**
var matchEmoji = "🏀"; // basketball emoji
User.setProperty("matchEmoji", matchEmoji, "string");

User.setProperty({
  name: 'currentMatch',
  value: "" + data[0] + "-•" + user.telegramid + "-•" + data[1] + "-•" + user.first_name + "-•" + data[2] + "-•" + data[3] + "-•0-•0-•0-•0-•1",
  type: "string",
});
User.setProperty({
  name: 'currentMatch',
  value: "" + data[0] + "-•" + user.telegramid + "-•" + data[1] + "-•" + user.first_name + "-•" + data[2] + "-•" + data[3] + "-•0-•0-•0-•0-•1",
  type: "string",
  user_telegramid: data[0]
});

// Delete the match request message
if (request.data) {
  var message_id = request.message.message_id;
  var chat_id = request.message.chat.id;

  Api.deleteMessage({
    chat_id: chat_id,
    message_id: message_id
  });
}

// Send match accepted message
Api.sendMessage({
  chat_id: request.chat_id,
  text: "<b>🏀 Match accepted!</b>\n\nPlayer 1: <a href='tg://user?id=" + data[0] + "'>" + data[1] + "</a>\nPlayer 2: <a href='tg://user?id=" + user.telegramid + "'>" + user.first_name + "</a>\n\n<b>" + data[1] + "</b>, your turn! To start, send a basketball emoji: 🏀",
  parse_mode: "html"
});
