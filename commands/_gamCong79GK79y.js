/*CMD
  command: /gamCong79GK79y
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

var data = params.split("-•");
var bet = parseFloat(data[2]);
var userId = user.telegramid;

// 🎲 Lock the match emoji
User.setProperty("matchEmoji", "🎲", "string");

if (data[1] === String(userId)) {
  var balance = Libs.ResourcesLib.userRes("balance");

  if (bet > balance.value()) {
    return Api.answerCallbackQuery({
      callback_query_id: request.id,
      text: "❌ You don't have enough balance",
      show_alert: true
    });
  }

  var displayName = user.username ? "@" + user.username : user.first_name;

  Api.editMessageText({
    message_id: request.message.message_id,
    text: `
<b><a href='tg://user?id=${userId}'>${displayName}</a></b> wants to play 🎲!

<b>Bet:</b> ₹${bet.toFixed(2)}
<b>Win Chance:</b> 50/50
<b>Win Multiplier:</b> 1.90x
<b>Target:</b> Score ${data[0]} points to win

<b>Game Rules:</b>
1️⃣ Each player takes turns rolling the dice.  
2️⃣ Higher roll = +1 point.  
3️⃣ Tie → No points.  
4️⃣ First to reach the target score wins.  
5️⃣ Winner gets <b>1.9x their bet in INR</b>.
    `,
    parse_mode: "HTML",
    reply_markup: {
      inline_keyboard: [
        [
          { text: "✅ Accept Match", callback_data: `/accept ${userId}-•${displayName}-•${bet}-•${data[0]}` },
          { text: "🤖 Play vs Bot", callback_data: `/play_with_bot2 ${bet} ${data[0]}` }
        ],
        [
          { text: "❌ Cancel", callback_data: `/cancelGhajGi78g ${userId}` }
        ]
      ]
    }
  });

} else {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ You can’t confirm another player’s match. Create your own!",
    show_alert: true
  });
}
