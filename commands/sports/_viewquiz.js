/*CMD
  command: /viewquiz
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

// CMD: /viewquiz

let quizId = params;
let quiz = Bot.getProperty("quiz_" + quizId);
if (!quiz) {
  return Bot.sendMessage("❌ Invalid Quiz ID.");
}

// Odds fix kar rahe hain (agar quiz me nahi hai toh 1.8 default)
let odds = quiz.odds || 1.8;

// Time info agar quiz me hai toh use karenge, warna blank
let timeInfo = quiz.time ? `⏰ Time: ${quiz.time}\n` : "";

// Options buttons same row mein
let optionsRow = quiz.options.map(opt => ({
  text: opt,
  callback_data: `/selectoption ${quizId} ${opt}`
}));

// Back button alag row mein
let backButton = [
  {
    text: "🔙 Back",
    callback_data: "/bet"
  }
];

// Final keyboard
let keyboard = [
  optionsRow,
  backButton
];

// Message text with time and odds on top, question below
let messageText = `*Bet #${quizId}:*\n\n${timeInfo}🎲 Odds: *${odds}x*\n\n*${quiz.question}*`;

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
