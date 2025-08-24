/*CMD
  command: /leavechat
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

// Command: /leavechat

// Remove user from in-game chat state
User.setProperty("inChat", false, "boolean");

// Remove user from global in-game chat list
let chatUsers = Bot.getProperty("inGameChatUsers", []);
let updatedUsers = chatUsers.filter(uid => uid !== user.telegramid);
Bot.setProperty("inGameChatUsers", updatedUsers, "json");

// Message text
let leaveText = "❌ *You have left the in-game chat.*\n\n" +
                "Tap below to join again and chat with everyone.";

// Inline button to rejoin
let keyboard = [
  [{ text: "💬 Join Chat Again", callback_data: "/joinchat" }]
];

// Edit if possible
if (request.message && request.message.message_id) {
  Api.editMessageText({
    chat_id: chat.chatid,
    message_id: request.message.message_id,
    text: leaveText,
    parse_mode: "Markdown",
    reply_markup: { inline_keyboard: keyboard }
  });
} else {
  Api.sendMessage({
    chat_id: chat.chatid,
    text: leaveText,
    parse_mode: "Markdown",
    reply_markup: { inline_keyboard: keyboard }
  });
}
