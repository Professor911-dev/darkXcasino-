/*CMD
  command: /cancelGhajGi78g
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

if(params != ""+user.telegramid+""){
  Api.answerCallbackQuery({
  callback_query_id: request.id,
  text: "You are not a part of this match",
  show_alert: true
})
  return
}

if (request.data) {
  var message_id = request.message.message_id;
  var chat_id = request.message.chat.id;

  Api.deleteMessage({
    chat_id: chat_id,
    message_id: message_id
  });
}

Api.answerCallbackQuery({
  callback_query_id: request.id,
  text: "❌ The Match has been cancelled successfully",
  show_alert: false
})
