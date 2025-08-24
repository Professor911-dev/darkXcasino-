/*CMD
  command: /deposit
  help: 
  need_reply: false
  auto_retry_time: 
  folder: deposit

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: /deposit@gumlingsbot
  group: 
CMD*/

// Callback query handler
Api.answerCallbackQuery({
  callback_query_id: request.id,
  text: "🚫 Currently Unavailable.",
  show_alert: false // true = popup, false = tooltip
});
