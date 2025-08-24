/*CMD
  command: /ball
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Football

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// CMD: /football

var minBet = Bot.getProperty("minBet") || 1;
var maxBet = Bot.getProperty("ball_maxbet") || 10000; // ⚽ max bet for Football
var balance = Libs.ResourcesLib.userRes("balance");
var currency = "₹";
var betAmount;

// 🔒 Private chat check
if (chat.chat_type === "private") {
  return Bot.runCommand("balls"); // redirect to main menu
}

// 📜 If no bet param
if (!params) {
  return Bot.sendMessage(
    "⚽ *Play Football*\n\nTo play, type:\n/football 100\n/football half\n/football all",
    { is_reply: true, parse_mode: "Markdown" }
  );
}

// 🧮 Parse bet input
if (params.toLowerCase() === "half") {
  betAmount = balance.value() * 0.5;
} else if (params.toLowerCase() === "all") {
  betAmount = balance.value();
} else if (!isNaN(parseFloat(params))) {
  betAmount = parseFloat(params);
} else {
  return Bot.sendMessage("❌ Invalid input! Use a number or 'half' or 'all'", { is_reply: true });
}

// ✅ Round to 2 decimals
betAmount = parseFloat(betAmount.toFixed(2));

// 🧯 Min bet check
if (betAmount < minBet) {
  return Api.sendMessage({
    text: `❌ <b>Minimum bet is</b> ${currency}${minBet.toFixed(2)}.`,
    parse_mode: "HTML",
    reply_to_message_id: request.message_id
  });
}

// 🔒 Max bet check
if (betAmount > maxBet) {
  return Api.sendMessage({
    text: `❌ <b>Maximum bet is</b> ${currency}${maxBet.toFixed(2)}.`,
    parse_mode: "HTML",
    reply_to_message_id: request.message_id
  });
}

// 💸 Balance check
if (betAmount > balance.value()) {
  return Api.sendMessage({
    text: `❌ <b>Not enough balance</b>\n\nYour balance: ${currency}${balance.value().toFixed(2)}\nBet amount: ${currency}${betAmount.toFixed(2)}`,
    parse_mode: "HTML",
    reply_to_message_id: request.message_id
  });
}

// ✅ Save bet
User.setProperty("football_amount", betAmount, "float");

// ✅ Lock emoji for football ⚽
User.setProperty("matchEmoji", "⚽", "string");

// ⚽ Ask for points to win
Api.sendMessage({
  text: "<b>⚽ Choose target points to win:</b>",
  parse_mode: "HTML",
  reply_to_message_id: request.message_id,
  reply_markup: {
    inline_keyboard: [
      [{ text: "3 Point Wins", callback_data: `/football_points 3•${user.telegramid}•${betAmount}` }],
      [{ text: "2 Point Wins", callback_data: `/football_points 2•${user.telegramid}•${betAmount}` }],
      [{ text: "1 Point Wins", callback_data: `/football_points 1•${user.telegramid}•${betAmount}` }],
      [{ text: "❌ Cancel", callback_data: `/cancelGhajGi78g ${user.telegramid}` }]
    ]
  }
});
