/*CMD
  command: /chat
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

if (chat.chat_type !== "private") {
  return Bot.sendMessage("❌ This command only works in private chat.");
}

let isInChat = User.getProperty("inChat", false);

// Message for join
let messageText = "💬 Tap below to join the in-game chat and start sending messages to everyone.";

let buttons = [];

if (!isInChat) {
  buttons = [
    [
      { text: "✅ Join Chat", callback_data: "/joinchat" }
    ]
  ];
} else {
  buttons = [
    [
      { text: "❌ Leave Chat", callback_data: "/leavechat" }
    ]
  ];
}

// If user is already in chat, show that info
if (isInChat) {
  messageText = "💬 You are *already in the in-game chat*.\n\nType your message to send it to everyone, or tap below to leave.";
}

Api.sendMessage({
  chat_id: chat.chatid,
  text: messageText,
  parse_mode: "Markdown",
  reply_markup: { inline_keyboard: buttons }
});
