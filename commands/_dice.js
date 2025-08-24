/*CMD
  command: /dice
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: /dice@gambledicebot
  group: 
CMD*/

// CMD: /dice

var minBet = Bot.getProperty("minBet") || 1;   // Minimum bet in INR
var maxBet = Bot.getProperty("dice_maxbet") || 5000; // Max bet INR, default 5000
var balance = Libs.ResourcesLib.userRes("balance");  // INR balance
var betAmount;

// 🔒 If private chat, redirect to main dice menu
if (chat.chat_type === "private") {
  return Bot.runCommand("/dices");
}

// ❓ No parameters -> show usage
if (!params) {
  return Bot.sendMessage(
    `🎲 To play, send 👉 /dice <amount> | /dice half | /dice all\n\nExamples:\n/dice 100  |  /dice half  |  /dice all`,
    { is_reply: true }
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
    text: `❌ <b>Minimum bet is</b> ₹${minBet.toFixed(2)}`,
    parse_mode: "HTML",
    reply_to_message_id: request.message_id
  });
}

if (betAmount > maxBet) {
  return Api.sendMessage({
    text: `❌ <b>Max bet allowed is</b> ₹${maxBet.toFixed(2)}`,
    parse_mode: "HTML",
    reply_to_message_id: request.message_id
  });
}

if (betAmount > balance.value()) {
  return Api.sendMessage({
    text: `❌ <b>Not enough balance</b>\n\nYour balance: ₹${balance.value().toFixed(2)}\nBet amount: ₹${betAmount.toFixed(2)}`,
    parse_mode: "HTML",
    reply_to_message_id: request.message_id
  });
}

// 🎯 Lock match emoji for this game
User.setProperty("matchEmoji", "🎲", "string");

// 🎯 Ask user to pick target points
Api.sendMessage({
  text: "<b>Please choose a target 🎯</b>",
  parse_mode: "HTML",
  reply_to_message_id: request.message_id,
  reply_markup: {
    inline_keyboard: [
      [{ text: "3 Point Wins", callback_data: `/startGame 3•${user.telegramid}•${betAmount}` }],
      [{ text: "2 Point Wins", callback_data: `/startGame 2•${user.telegramid}•${betAmount}` }],
      [{ text: "1 Point Wins", callback_data: `/startGame 1•${user.telegramid}•${betAmount}` }],
      [{ text: "❌ Cancel", callback_data: `/cancelGhajGi78g ${user.telegramid}` }]
    ]
  }
});
