/*CMD
  command: /startGame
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

var data = params.split("•");

// 🎲 Lock the match emoji for this game
User.setProperty("matchEmoji", "🎲", "string");

if (data[1] === String(user.telegramid)) {
  Api.editMessageText({
    message_id: request.message.message_id,
    text: `*🎲 Game Confirmation*\n\n*Your Bet:* ₹${parseFloat(data[2]).toFixed(2)}\n*Win Chance:* 50/50\n*Win Multiplier:* 1.90x\n*Target:* Score ${data[0]} points to win`,
    parse_mode: "Markdown",
    reply_markup: {
      inline_keyboard: [
        [
          { text: "✅ Confirm", callback_data: `/gamCong79GK79y ${data[0]}-•${data[1]}-•${data[2]}` },
          { text: "🤖 Play with bot", callback_data: `/play_with_bot2 ${data[2]} ${data[0]}` }
        ],
        [
          { text: "❌ Cancel", callback_data: `/cancelGhajGi78g ${user.telegramid}` }
        ]
      ]
    }
  });
}
