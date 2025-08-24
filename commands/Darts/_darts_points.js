/*CMD
  command: /darts_points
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

// Callback: /darts_points 2•123456789•100
let data = params.split("•");

let targetPoints = data[0];            // 1, 2, or 3
let creatorId = data[1];               // The user who created the game
let betAmount = parseFloat(data[2]);   // Bet amount

// Currency settings (INR)
let currency = "₹";

// 🎯 Match emoji lock for darts
User.setProperty("matchEmoji", "🎯", "string");

// ✅ If creator confirms game
if (creatorId === String(user.telegramid)) {
  Api.editMessageText({
    chat_id: chat.chatid,
    message_id: request.message.message_id,
    text: `*🎯 Game Confirmation*\n\n*Bet Amount:* ${currency}${betAmount.toFixed(2)}\n*Points to Win:* ${targetPoints}\n*Multiplier:* 1.90x\n\nPlease confirm to proceed.`,
    parse_mode: "Markdown",
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: "✅ Confirm",
            callback_data: `/confirm_darts ${targetPoints}-•${creatorId}-•${betAmount}`
          },
          {
            text: "🤖 Play with Bot",
            callback_data: `/playbot_darts ${betAmount} ${targetPoints}`
          }
        ],
        [
          {
            text: "❌ Cancel",
            callback_data: `/cancelGhajGi78g ${creatorId}`
          }
        ]
      ]
    }
  });
}
