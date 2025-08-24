/*CMD
  command: cancel_tip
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

let key = "tip_confirm_" + user.telegramid;
let data = Bot.getProperty(key);

if (!data) {
  return Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ No active tip.",
    show_alert: true
  });
}

if (user.telegramid !== data.from_id) {
  return Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ You are not authorized to cancel this tip.",
    show_alert: true
  });
}

// Clear stored tip request
Bot.setProperty(key, null);

// Edit the message to reflect cancellation
Api.editMessageText({
  chat_id: request.message.chat.id,
  message_id: request.message.message_id,
  text: "❌ Tip cancelled",
  parse_mode: "html", // safe, but not strictly needed since no formatting
  reply_to_message_id: data.reply_id
});
