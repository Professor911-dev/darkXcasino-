/*CMD
  command: gamechat_wait
  help: 
  need_reply: true
  auto_retry_time: 
  folder: chat

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// Command: gamechat_wait

// Check exit command
if (message && message.toLowerCase() === "exit") {
  let chatUsers = Bot.getProperty("inGameChatUsers", []);
  let index = chatUsers.indexOf(user.telegramid);
  if (index !== -1) {
    chatUsers.splice(index, 1);
    Bot.setProperty("inGameChatUsers", chatUsers, "json");
  }
  User.setProperty("inChat", false, "boolean");

  Api.sendMessage({
    chat_id: chat.chatid,
    text: "❌ You have left the in-game chat. Use /joinchat to join again."
  });
  return;
}

// Rate limit (2 sec)
let lastMessageTime = User.getProperty("lastChatMessageTime", 0);
let now = new Date().getTime();
if (now - lastMessageTime < 2000) {
  Bot.run({
    command: "gamechat_wait"
  });
  return Api.sendMessage({
    chat_id: chat.chatid,
    text: "⏳ Wait 2 seconds before sending another message."
  });
}
User.setProperty("lastChatMessageTime", now, "integer");

// Forward message to all in chat
let chatUsers = Bot.getProperty("inGameChatUsers", []);
for (let i = 0; i < chatUsers.length; i++) {
  let uid = chatUsers[i];
  if (uid != user.telegramid) {
    Api.sendMessage({
      chat_id: uid,
      text: `💬 <b>${user.first_name}:</b> ${message}`,
      parse_mode: "HTML"
    });
  }
}

// ✅ Send "Your message has been sent" only ONCE per join
if (!User.getProperty("inGameChatAnnounced")) {
  Api.sendMessage({
    chat_id: chat.chatid,
    text: "✅ Your message has been *sent*",
    parse_mode: "Markdown"
  });
  User.setProperty("inGameChatAnnounced", true, "boolean");
}

// Continue waiting
Bot.run({
  command: "gamechat_wait"
});
