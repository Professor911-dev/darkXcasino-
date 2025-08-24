/*CMD
  command: /main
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

if (request.data) {
  if (request.data.startsWith("set_currency")) {
    var currency = request.data.split(" ")[1];
    User.setProperty("currency", currency, "string");

    Api.editMessageText({
      message_id: request.message.message_id,
      text: `✅ Currency set to *${currency}*`,
      parse_mode: "Markdown"
    });
    return;
  }
}
