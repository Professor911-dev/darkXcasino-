/*CMD
  command: /cancelTip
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

Api.editMessageText({
  chat_id: chat.chatid,
  message_id: message.message_id,
  text: "❌ Tip cancelled by user."
});
