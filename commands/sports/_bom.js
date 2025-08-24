/*CMD
  command: /bom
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

// CMD: /bet

if (chat.chat_type && chat.chat_type !== "private") {
  return Bot.sendMessage("❌ This command only works in private chat.");
}

let quizCount = Bot.getProperty("quiz_count", 0);
if (quizCount == 0) {
  return Bot.sendMessage("❌ No Bets Found.");
}

let buttons = [];

for (let i = 1; i <= quizCount; i++) {
  let quiz = Bot.getProperty("quiz_" + i);
  if (!quiz) continue;

  // Only show quiz title button
  buttons.push([{ text: `#${i}: ${quiz.question}`, callback_data: `/viewquiz ${i}` }]);
}

// Add Back button in the last row
buttons.push([{ text: "🔙 Back", callback_data: "/bet" }]);

let messageText = "*🔮 Active Bets:*";

if (request && request.message) {
  Api.editMessageText({
    chat_id: chat.chatid,
    message_id: request.message.message_id,
    text: messageText,
    disable_web_page_preview: true,
    parse_mode: "Markdown",
    reply_markup: { inline_keyboard: buttons }
  });
} else {
  Api.sendMessage({
    chat_id: chat.chatid,
    text: messageText,
    disable_web_page_preview: true,
    parse_mode: "Markdown",
    reply_markup: { inline_keyboard: buttons }
  });
}
