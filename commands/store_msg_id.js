/*CMD
  command: store_msg_id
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

if (!request || !request.message) return;

User.setProperty("mines_msg_id", request.message.message_id, "integer");
User.setProperty("mines_chat_id", request.message.chat.id, "integer");
