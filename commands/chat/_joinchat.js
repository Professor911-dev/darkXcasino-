/*CMD
  command: /joinchat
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

// Command: /joinchat

// Add user to in-game chat list
let chatUsers = Bot.getProperty("inGameChatUsers", []);
if (!chatUsers.includes(user.telegramid)) {
  chatUsers.push(user.telegramid);
  Bot.setProperty("inGameChatUsers", chatUsers, "json");
}

// Mark user as in chat
User.setProperty("inChat", true, "boolean");

// Message text
let joinText = "✅ *You have joined the in-game chat.*\n\n" +
               "Type your message now and it will be sent to everyone in chat.";

// Inline button to leave chat
let keyboard = [
  [{ text: "❌ Leave Chat", callback_data: "/leavechat" }]
];

// Edit message if possible
if (request.message && request.message.message_id) {
  Api.editMessageText({
    chat_id: chat.chatid,
    message_id: request.message.message_id,
    text: joinText,
    parse_mode: "Markdown",
    reply_markup: { inline_keyboard: keyboard }
  });
} else {
  Api.sendMessage({
    chat_id: chat.chatid,
    text: joinText,
    parse_mode: "Markdown",
    reply_markup: { inline_keyboard: keyboard }
  });
}

// Enable Wait for Answer
Bot.run({
  command: "gamechat_wait"
});
