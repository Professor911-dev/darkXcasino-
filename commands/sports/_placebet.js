/*CMD
  command: /placebet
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

// CMD: /placebet

let data = params;
if (!data || data === "") data = options && options.data ? options.data : "";

let parts = data.split(" ");
if (parts.length < 3) return Bot.sendMessage("❗Usage:\n/placebet quiz_id option amount");

let quizId = parts[0];
let selectedOption = parts.slice(1, parts.length - 1).join(" ");
let amountString = parts[parts.length - 1].replace(/[^0-9.]/g, '');
let amount = parseFloat(amountString);

if (isNaN(amount) || amount < 1) return Bot.sendMessage("❌ Minimum bet is $1.");

let quiz = Bot.getProperty("quiz_" + quizId);
if (!quiz || !quiz.options.includes(selectedOption)) {
  return Bot.sendMessage("❌ Invalid bet or option.");
}

let allBets = Bot.getProperty("all_quiz_bets", {});
if (!allBets[quizId]) allBets[quizId] = {};
if (allBets[quizId][user.telegramid]) {
  return Bot.sendMessage("❗ You already placed a bet.");
}

let bal = Libs.ResourcesLib.userRes("balance");
if (bal.value() < amount) return Bot.sendMessage("❌ Not enough balance.");

bal.remove(amount);
allBets[quizId][user.telegramid] = {
  option: selectedOption,
  amount: amount,
  status: "active",
  time: new Date().toISOString()
};

Bot.setProperty("all_quiz_bets", allBets, "json");

// Save bet history per user, limit 100 bets stored to keep small
let history = Bot.getProperty("bet_history_" + user.telegramid, []);
history.push({
  quizId: quizId,
  question: quiz.question,
  option: selectedOption,
  amount: amount,
  status: "active",
  time: new Date().toISOString()
});
if (history.length > 100) history.shift();
Bot.setProperty("bet_history_" + user.telegramid, history, "json");

// Prepare message text and keyboard with Back button
let messageText = `✅ *Bet Placed!*\n\n📝 Quiz: *${quiz.question}*\n📌 Bet: *${selectedOption}*\n💸 Amount: *$${amount}*`;

let keyboard = [
  [
    {
      text: "🔙 Back",
      callback_data: `/viewquiz ${quizId}`
    }
  ]
];

// Edit existing message if callback, else send new
if (request && request.message) {
  Api.editMessageText({
    chat_id: chat.chatid,
    message_id: request.message.message_id,
    text: messageText,
    parse_mode: "Markdown",
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: keyboard
    }
  });
} else {
  Bot.sendInlineKeyboard(keyboard, messageText, { parse_mode: "Markdown" });
}

// Notify channel about the new bet
Api.sendMessage({
  chat_id: "-1001785889518", // Replace with your channel id
  text: `🎲 New Bet Placed!\n\n👤 User: [${user.username || user.first_name}](tg://user?id=${user.telegramid})\n📝 Quiz: *${quiz.question}*\n📌 Answer: *${selectedOption}*\n💸 Amount: *$${amount}*`,
  parse_mode: "Markdown"
});
