/*CMD
  command: /darts
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Darts

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// CMD: /darts

var minBet = Bot.getProperty("minBet") || 1;     // Minimum bet in INR
var maxBet = Bot.getProperty("darts_maxbet") || 5000; // Max bet in INR (default 5000)
var balance = Libs.ResourcesLib.userRes("balance");  
var currency = "₹";  // INR symbol
var betAmount;

// 🔒 If private chat, redirect to main darts menu
if (chat.chat_type === "private") {
  return Bot.runCommand("dartss");
}

// ❓ No parameters -> show usage
if (!params) {
  return Bot.sendMessage(
    `🎯 *Play Darts*\n\nTo play, send 👉 /darts <amount> | /darts half | /darts all\n\nExamples:\n/darts 100  |  /darts half  |  /darts all`,
    { parse_mode: "Markdown", is_reply: true }
  );
}

// 💰 Bet amount parser
let p = params.toLowerCase();
if (p === "half") {
  betAmount = balance.value() * 0.5;
} else if (p === "all") {
  betAmount = balance.value();
} else if (!isNaN(parseFloat(params))) {
  betAmount = parseFloat(params);
} else {
  return Bot.sendMessage("❌ Invalid input! Use a number, 'half', or 'all'.", { is_reply: true });
}

// ✅ Round to 2 decimals
betAmount = parseFloat(betAmount.toFixed(2));

// 🚫 Bet validations
if (betAmount < minBet) {
  return Api.sendMessage({
    text: `❌ <b>Minimum bet is</b> ${currency}${minBet.toFixed(2)}`,
    parse_mode: "HTML",
    reply_to_message_id: request.message_id
  });
}

if (betAmount > maxBet) {
  return Api.sendMessage({
    text: `❌ <b>Max bet allowed is</b> ${currency}${maxBet.toFixed(2)}`,
    parse_mode: "HTML",
    reply_to_message_id: request.message_id
  });
}

if (betAmount > balance.value()) {
  return Api.sendMessage({
    text: `❌ <b>Not enough balance</b>\n\nYour balance: ${currency}${balance.value().toFixed(2)}\nBet amount: ${currency}${betAmount.toFixed(2)}`,
    parse_mode: "HTML",
    reply_to_message_id: request.message_id
  });
}

// ✅ Store bet amount
User.setProperty("darts_amount", betAmount, "float");

// 🎯 Lock match emoji
User.setProperty("matchEmoji", "🎯", "string");

// 🎯 Ask user to pick target points
Api.sendMessage({
  text: "<b>🎯 Choose target points to win:</b>",
  parse_mode: "HTML",
  reply_to_message_id: request.message_id,
  reply_markup: {
    inline_keyboard: [
      [{ text: "3 Point Wins", callback_data: `/darts_points 3•${user.telegramid}•${betAmount}` }],
      [{ text: "2 Point Wins", callback_data: `/darts_points 2•${user.telegramid}•${betAmount}` }],
      [{ text: "1 Point Wins", callback_data: `/darts_points 1•${user.telegramid}•${betAmount}` }],
      [{ text: "❌ Cancel", callback_data: `/cancelGhajGi78g ${user.telegramid}` }]
    ]
  }
});
