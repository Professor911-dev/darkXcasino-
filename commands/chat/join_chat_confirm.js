/*CMD
  command: join_chat_confirm
  help: 
  need_reply: false
  auto_retry_time: 
  folder: chat

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let chatUsers = Bot.getProperty("inGameChatUsers", []);
if (!chatUsers.includes(user.telegramid)) {
  chatUsers.push(user.telegramid);
  Bot.setProperty("inGameChatUsers", chatUsers, "json");
}
User.setProperty("inChat", true, "boolean");
Bot.sendMessage("✅ You have joined the in-game chat.\n\nSimply type any message, and it will be sent to all users in the chat.\n\n⚠️ Please wait 2 seconds between messages.");
