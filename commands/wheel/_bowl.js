/*CMD
  command: /bowl
  help: 
  need_reply: false
  auto_retry_time: 
  folder: wheel

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: /bowl@gumlingsbot
  group: 
CMD*/

// CMD: /bowl

var minBet = Bot.getProperty("bowl_minbet") || 1;
var maxBet = Bot.getProperty("bowl_maxbet") || 10000;
var balance = Libs.ResourcesLib.userRes("balance");
var betAmount;

// 🔒 Check if in private chat
if (chat.chat_type === "private") {
  return Bot.runCommand("bl");
}

// 🧾 If no bet param
if (!params) {
  return Bot.sendMessage(
    "🎳 *Play Bowling*\n\nTo play, type the command /bowl with the desired bet.\n\nExamples:\n/bowl 100\n/bowl half\n/bowl all",
    { is_reply: true }
  );
}

// 🧮 Parse bet amount
if (params.toLowerCase() === "half") {
  betAmount = balance.value() * 0.5;
} else if (params.toLowerCase() === "all") {
  betAmount = balance.value();
} else if (!isNaN(parseFloat(params))) {
  betAmount = parseFloat(params);
} else {
  return Bot.sendMessage("❌ Invalid input! Use a number or 'half' or 'all'", { is_reply: true });
}

// ✅ Round to 2 decimal places
betAmount = parseFloat(betAmount.toFixed(2));

// 🧯 Minimum bet check
if (betAmount < minBet) {
  return Api.sendMessage({
    text: `❌ <b>Minimum bet is</b> ₹${minBet.toFixed(2)}.`,
    parse_mode: "HTML",
    reply_to_message_id: request.message_id
  });
}

// 🛑 Maximum bet check
if (betAmount > maxBet) {
  return Api.sendMessage({
    text: `❌ <b>Maximum bet is</b> ₹${maxBet.toFixed(2)}.`,
    parse_mode: "HTML",
    reply_to_message_id: request.message_id
  });
}

// 💸 Balance check
if (betAmount > balance.value()) {
  return Api.sendMessage({
    text: `❌ <b>Not enough balance</b>\n\nYour balance: ₹${balance.value().toFixed(2)}\nBet amount: ₹${betAmount.toFixed(2)}`,
    parse_mode: "HTML",
    reply_to_message_id: request.message_id
  });
}

// ✅ Store bet amount
User.setProperty("bowl_amount", betAmount, "float");

// 🎳 Match emoji lock
var matchEmoji = "🎳";
User.setProperty("matchEmoji", matchEmoji, "string");

// 🎯 Ask for points
Api.sendMessage({
  text: "<b>🎳 Choose target points to win:</b>",
  parse_mode: "HTML",
  reply_to_message_id: request.message_id,
  reply_markup: {
    inline_keyboard: [
      [{ text: "3 Point Wins", callback_data: `/bowl_points 3•${user.telegramid}•${betAmount}` }],
      [{ text: "2 Point Wins", callback_data: `/bowl_points 2•${user.telegramid}•${betAmount}` }],
      [{ text: "1 Point Wins", callback_data: `/bowl_points 1•${user.telegramid}•${betAmount}` }],
      [{ text: "❌ Cancel", callback_data: `/cancelGhajGi78g ${user.telegramid}` }]
    ]
  }
});
