/*CMD
  command: /bet
  help: 
  need_reply: false
  auto_retry_time: 
  folder: sports

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// CMD: /mainmenu

if (chat.chat_type !== "private") {
  return Api.sendMessage({
    chat_id: chat.chatid,
    text: `❌ This command can only be used in private chat, ${user.first_name}.`,
    parse_mode: "Markdown"
  });
}

var keyboard = [
  [
    { text: "🔴 Live Bets", callback_data: "/bom" },
    { text: "🟢 Active Bet", callback_data: "/activebet" }
  ],
  [
    { text: "📜 Bet History", callback_data: "/bethistory" }
  ]
];

var messageText = "📊 *Please select an option:*";

if (request && request.message) {
  Api.editMessageText({
    chat_id: chat.chatid,
    message_id: request.message.message_id,
    text: messageText,
    disable_web_page_preview: true,
    parse_mode: "Markdown",
    reply_markup: { inline_keyboard: keyboard }
  });
} else {
  Api.sendMessage({
    chat_id: chat.chatid,
    text: messageText,
    disable_web_page_preview: true,
    parse_mode: "Markdown",
    reply_markup: { inline_keyboard: keyboard }
  });
}
