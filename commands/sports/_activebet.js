/*CMD
  command: /activebet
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

// CMD: /activebet

let allBets = Bot.getProperty("all_quiz_bets", {});
let activeBets = [];

for (let quizId in allBets) {
  let userBets = allBets[quizId];
  if (userBets[user.telegramid] && userBets[user.telegramid].status === "active") {
    let bet = userBets[user.telegramid];
    let quiz = Bot.getProperty("quiz_" + quizId) || { question: "Bet closed or not found" };

    // Bet date agar bet object me hai toh use karenge, nahi toh blank
    let betDate = bet.date ? bet.date : "";

    // Quiz time agar quiz me hai toh use karenge, nahi toh blank
    let timeInfo = quiz.time ? `⏰ Time: ${quiz.time}` : "";

    // Odds quiz se milega, agar nahi toh default 1.8
    let odds = quiz.odds ? quiz.odds : 1.8;

    let betInfo = `📝 *${quiz.question}*` +
                  `\n${timeInfo}` +
                  `\nAnswer: ${bet.option}` +
                  `\nAmount: $${bet.amount}` +
                  `\nOdds: ${odds}x` +
                  (betDate ? `\nDate: ${betDate}` : "") +
                  `\nBet ID: ${quizId}`;

    activeBets.push(betInfo);
  }
}

let messageText = "";

if (activeBets.length === 0) {
  messageText = "📭 You have no active bets.";
} else {
  messageText = `📊 *Your Active Bets:*\n\n${activeBets.join("\n\n")}`;
}

let button = [
  [
    { text: "⬅️ Back", callback_data: "/bet" }
  ]
];

// Edit existing message if it’s a callback or send a new one if not
if (request && request.message) {
  Api.editMessageText({
    chat_id: chat.chatid,
    message_id: request.message.message_id,
    text: messageText,
    disable_web_page_preview: true,
    parse_mode: "Markdown",
    reply_markup: { inline_keyboard: button }
  });
} else {
  Api.sendMessage({
    chat_id: chat.chatid,
    text: messageText,
    disable_web_page_preview: true,
    parse_mode: "Markdown",
    reply_markup: { inline_keyboard: button }
  });
}
