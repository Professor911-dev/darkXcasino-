/*CMD
  command: /setcurr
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

var currency = params; // params = "INR" or "USDT"
User.setProperty("currency", currency, "string");

Api.editMessageText({
  message_id: request.message.message_id,
  text: `✅ Currency set to *${currency}*`,
  parse_mode: "Markdown"
});
