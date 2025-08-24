/*CMD
  command: gogo
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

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
let minBet = 0.5;

let rawParams = "";

if (typeof params === "string") {
  rawParams = params.trim().toLowerCase();
} else if (Array.isArray(params)) {
  rawParams = params.join(" ").trim().toLowerCase();
}

let userName = escapeMarkdown(user.first_name || user.username || "Player");

let bet = 0;

if (!rawParams) {
  bet = minBet;  // ✅ default 0.5 bet if no input
} else if (rawParams === "half") {
  bet = balance.value() / 2;
} else if (rawParams === "all") {
  bet = balance.value();
} else {
  bet = parseFloat(rawParams);
}

if (isNaN(bet) || bet < minBet) {
  return Api.sendMessage({
    chat_id: chat.chatid,
    text: `❌ Minimum bet is $${minBet}`,
    parse_mode: "Markdown",
    reply_to_message_id: request.message_id
  });
}

if (balance.value() < bet) {
  return Api.sendMessage({
    chat_id: chat.chatid,
    text: `❌ Insufficient balance.\nYour balance: $${balance.value().toFixed(2)}`,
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
  reply_to_message_id: request.message_id
};

// Unique key
let gameKey = "pump_game_" + chat.chatid + "_" + user.telegramid;
Bot.setProperty(gameKey, game, "json");

// Inline buttons
let buttons = [
  [
    { text: "🎈 Pump", callback_data: "pump_btn" },
    { text: "💸 Cashout", callback_data: "cashout_btn" }
  ],
  [
    { text: "⬅️ Back", callback_data: "/games" }
  ]
];

// Game text
let gameText = `🎈 *Pump Balloon Game Started!*

👤 Player: *${userName}*
💰 Bet: *$${bet.toFixed(2)}*
🎯 Multiplier: *1.00x*

Pump carefully!`;

try {
  Api.editMessageText({
    chat_id: chat.chatid,
    message_id: request.message.message_id,
    text: gameText,
    parse_mode: "Markdown",
    reply_markup: { inline_keyboard: buttons }
  });
} catch (e) {
  Api.sendMessage({
    chat_id: chat.chatid,
    text: gameText,
    parse_mode: "Markdown",
    reply_to_message_id: request.message_id,
    reply_markup: { inline_keyboard: buttons }
  });
}
