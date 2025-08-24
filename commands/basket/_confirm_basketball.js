/*CMD
  command: /confirm_basketball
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

// CMD: /confirm_basketball 2-•123456789-•100
var data = params.split("-•");
var targetPoints = data[0];        // 1, 2, or 3
var creatorId = data[1];           // Telegram ID of creator
var bet = parseFloat(data[2]);     // Bet amount
var userId = user.telegramid;

// Match emoji lock for basketball
var matchEmoji = "🏀"; // basketball emoji
User.setProperty("matchEmoji", matchEmoji, "string");

if (creatorId === String(userId)) {
  var balance = Libs.ResourcesLib.userRes("balance");

  if (bet > balance.value()) {
    Api.answerCallbackQuery({
      callback_query_id: request.id,
      text: "❌ You don't have enough balance",
      show_alert: true
    });
    return;
  }

  var displayName = user.username ? user.username : user.first_name;

  Api.editMessageText({
    message_id: request.message.message_id,
    text: `
<b><a href='tg://user?id=${userId}'>${displayName}</a></b> wants to play 🏀 Basketball!

<b>• Bet:</b> ₹${bet}
<b>• Points to Win:</b> ${targetPoints}
<b>• Win Multiplier:</b> 1.90x

<b>📜 Game Rules:</b>
• Both players send 🏀 emoji on their turn.  
• Higher basketball score wins the round = 1 point.  
• Tie = No points.  
• First to reach ${targetPoints} points wins the match.  
• Winner gets 1.9x bet amount.

Click "Accept Match" to play against this player!
    `,
    parse_mode: "HTML",
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: "✅ Accept Match",
            callback_data: `/accept_basketball ${userId}-•${displayName}-•${bet}-•${targetPoints}`
          },
          {
            text: "🤖 Play with Bot",
            callback_data: `/playbask1 ${bet} ${targetPoints}`
          }
        ],
        [
          {
            text: "❌ Cancel",
            callback_data: `/cancelGhajGi78g ${userId}`
          }
        ]
      ]
    }
  });
} else {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ You can't confirm another player's match.",
    show_alert: true
  });
}
