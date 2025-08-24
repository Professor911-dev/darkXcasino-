/*CMD
  command: /pump
  help: 
  need_reply: false
  auto_retry_time: 
  folder: hilo

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

function escapeMarkdown(text) {
  return text.replace(/[_*[\]()~>#+=|{}.!-]/g, "\\$&");
}

let balance = Libs.ResourcesLib.userRes("balance");
let minBet = 5;

let rawParams = "";

if (typeof params === "string") {
  rawParams = params.trim().toLowerCase();
} else if (Array.isArray(params)) {
  rawParams = params.join(" ").trim().toLowerCase();
}

let userName = escapeMarkdown(user.first_name || user.username || "Player");

if (!rawParams) {
  return Api.sendMessage({
    chat_id: chat.chatid,
    text: `🎈 *Pump Balloon Game*

To play, type the command /pump followed by your bet.

Examples:
 /pump 5.50 - play with ₹5.50
 /pump half - play with half of your balance
 /pump all - play all-in`,
    parse_mode: "Markdown",
    reply_to_message_id: request.message_id
  });
}

let bet = 0;

if (rawParams === "half") {
  bet = balance.value() / 2;
} else if (rawParams === "all") {
  bet = balance.value();
} else {
  bet = parseFloat(rawParams);
}

if (isNaN(bet) || bet < minBet) {
  return Api.sendMessage({
    chat_id: chat.chatid,
    text: `❌ Minimum bet is ₹${minBet}`,
    parse_mode: "Markdown",
    reply_to_message_id: request.message_id
  });
}

if (balance.value() < bet) {
  return Api.sendMessage({
    chat_id: chat.chatid,
    text: `❌ Insufficient balance.\nYour balance: ₹${balance.value().toFixed(2)}`,
    parse_mode: "Markdown",
    reply_to_message_id: request.message_id
  });
}

// Deduct balance
balance.remove(bet);

// Game object
let game = {
  userId: user.telegramid,
  owner_id: user.telegramid,
  bet: bet,
  multiplier: 1.00,
  isActive: true,
  chat_id: chat.chatid,
  reply_to_message_id: request.message_id  // 🟢 Save user message ID for reply
};

// Unique key by chat + user
let gameKey = "pump_game_" + chat.chatid + "_" + user.telegramid;
Bot.setProperty(gameKey, game, "json");

// Inline buttons
let buttons = [
  [{ text: "🎈 Pump", callback_data: "pump_btn" }, { text: "💸 Cashout", callback_data: "cashout_btn" }],
];

// Send game message
Api.sendMessage({
  chat_id: chat.chatid,
  text: `🎈 *Pump Balloon Game Started!*\n\n👤 Player: *${userName}*\n💰 Bet: *₹${bet.toFixed(2)}*\n🎯 Multiplier: *1.00x*\n\nPump carefully!`,
  parse_mode: "Markdown",
  reply_to_message_id: request.message_id,  // ✅ reply to user
  reply_markup: { inline_keyboard: buttons }
});
