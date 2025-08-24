/*CMD
  command: /selectTarget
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

var parts = params.split(" ");
var amount = parts[0];
var mode = parts[1];

Api.editMessageText({
  chat_id: chat.chatid,
  message_id: request.message.message_id,
  text: `<b>You chose:</b> ${mode === "crazy" ? "🌀 Crazy Mode" : "🎯 Normal Mode"}\n\nNow select your target points:`,
  parse_mode: "html",
  reply_markup: {
    inline_keyboard: [
      [{ text: "3 Point Wins", callback_data: `/startGame ${amount} 3 ${mode}` }],
      [{ text: "2 Point Wins", callback_data: `/startGame ${amount} 2 ${mode}` }],
      [{ text: "1 Point Wins", callback_data: `/startGame ${amount} 1 ${mode}` }],
      [{ text: "❌ Cancel", callback_data: `/cancelGhajGi78g ${user.telegramid}` }]
    ]
  }
});
