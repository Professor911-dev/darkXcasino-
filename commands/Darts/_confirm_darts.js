/*CMD
  command: /confirm_darts
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Darts

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// CMD: /confirm_darts 2-•123456789-•100
var data = params.split("-•");
var targetPoints = data[0];        // 1, 2, or 3
var creatorId = data[1];           // Telegram ID of creator
var bet = parseFloat(data[2]);     // Bet amount
var userId = user.telegramid;

// Currency INR
var currency = "₹";

// 🎯 Match emoji lock for darts
User.setProperty("matchEmoji", "🎯", "string");

if (creatorId === String(userId)) {
  var balance = Libs.ResourcesLib.userRes("balance");

  // 🚫 Balance check
  if (bet > balance.value()) {
    Api.answerCallbackQuery({
      callback_query_id: request.id,
      text: "❌ Not enough balance to confirm this match.",
      show_alert: true
    });
    return;
  }

  var displayName = user.username ? "@" + user.username : user.first_name;

  // 📝 Edit message with game details
  Api.editMessageText({
    chat_id: chat.chatid,
    message_id: request.message.message_id,
    text: `
<b><a href='tg://user?id=${userId}'>${displayName}</a></b> wants to play 🎯 Darts!

<b>• Bet:</b> ${currency}${bet.toFixed(2)}
<b>• Points to Win:</b> ${targetPoints}
<b>• Win Multiplier:</b> 1.90x

<b>📜 Game Rules:</b>
• Both players send 🎯 emoji on their turn.  
• Higher dartboard score = 1 point.  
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
            callback_data: `/accept_darts ${userId}-•${displayName}-•${bet}-•${targetPoints}`
          },
          {
            text: "🤖 Play with Bot",
            callback_data: `/playbot_darts ${bet} ${targetPoints}`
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
