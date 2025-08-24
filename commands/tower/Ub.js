/*CMD
  command: Ub
  help: 
  need_reply: false
  auto_retry_time: 
  folder: tower

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// Callback query handler
Api.answerCallbackQuery({
  callback_query_id: request.id,
  text: "🚫 Currently Unavailable.",
  show_alert: false // true = popup, false = tooltip
});
