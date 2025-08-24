/*CMD
  command: delete_notifications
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

if (request.data == "delete_notifications") {
  Bot.setProperty("globalNotification", "", "string");
  Api.editMessageText({
    chat_id: request.message.chat.id,
    message_id: request.message.message_id,
    text: "🗑️ All notifications deleted successfully!",
    parse_mode: "markdown"
  });
  return;
}
