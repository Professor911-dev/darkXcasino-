/*CMD
  command: /tower
  help: 
  need_reply: false
  auto_retry_time: 
  folder: tower

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: /tower@gumlingsbot
  group: 
CMD*/

// 🔹 Command: /tower [amount|half|all]
let minBet = 10;
let fixedMaxBet = Bot.getProperty("tower_maxbet") || 20; // default 20
let args = params ? params.trim().toLowerCase() : "";
var balance = Libs.ResourcesLib.userRes("balance").value();
if (isNaN(balance)) { balance = 0; }

var bet = User.getProperty("tower_bet") || 10;

// 🔹 Helper for errors
function sendError(msg) {
  let msgOpts = {
    chat_id: chat.chatid,
    text: msg,
    parse_mode: "Markdown"
  };
  if (chat.chat_type !== "private" && request.message_id) {
    msgOpts.reply_to_message_id = request.message_id;
  }
  return Api.sendMessage(msgOpts);
}

// ✅ Dynamic bet system
if (args) {
  if (args === "half") {
    bet = balance / 2;
    if (bet < 0.01) { bet = 0.01; }
  } else if (args === "all") {
    bet = balance;
    if (bet < 0.01) { bet = 0.01; }
  } else {
    let amt = parseFloat(args);
    if (!isNaN(amt) && amt > 0) {
      bet = amt;
    } else {
      return sendError("❌ Invalid amount.\n\nUse:\n• `/tower 1.5`\n• `/tower half`\n• `/tower all`");
    }
  }

  // ✅ Min bet check
  if (bet < minBet) {
    return sendError(`❌ Minimum bet is ₹${minBet}`);
  }

  // ✅ Max bet check
  if (bet > fixedMaxBet) {
    return sendError(`❌ Maximum bet is ₹${fixedMaxBet}`);
  }

  // ✅ Balance check
  if (bet > balance) {
    return sendError("❌ Insufficient balance for this bet.");
  }

  User.setProperty("tower_bet", bet);
}

// ✅ Store structured owner lock correctly in GLOBAL
Bot.setProperty("tower_data", { owner_id: user.telegramid }, "json");
Bot.setProperty("tower_active", true, "bool");

// ✅ Get mode and determine tiles per row and multipliers
var mode = User.getProperty("tower_mode") || "Medium";
var modeIcon = mode === "Easy" ? "🟢" : mode === "Medium" ? "🟡" : "🔴";

let tilesPerRow;
let multipliers;

if (mode === "Easy") {
  tilesPerRow = 4;
  multipliers = [1.10, 1.25, 1.40, 1.60, 1.85, 2.15, 2.50, 2.90, 3.40];
} else if (mode === "Medium") {
  tilesPerRow = 3;
  multipliers = [1.20, 1.50, 2.00, 3.00, 5.00, 8.00, 12.00, 18.00, 30.00];
} else {
  // Hard
  tilesPerRow = 2;
  multipliers = [1.50, 2.00, 3.00, 5.00, 8.00, 12.00, 18.00, 30.00, 50.00];
}

// ✅ Generate blank tile grid preview
let grid = [];
for (let r = 0; r < 9; r++) {
  let row = [];
  for (let c = 0; c < tilesPerRow; c++) {
    row.push({ text: "⠀", callback_data: "ignore" });
  }
  grid.push(row);
}

// ✅ Buttons
let controlRow = [{ text: "ℹ️ Rules", callback_data: "/tower_rules" }];
let modeRow = [
  { text: "⬅️", callback_data: "/tower_mode_left" },
  { text: `${modeIcon} ${mode}`, callback_data: "/tower_mode_toggle" },
  { text: "➡️", callback_data: "/tower_mode_right" }
];
let rulesRow = [{ text: "✅ Start Game", callback_data: "/tower_start" }];

// ✅ Message text
let messageText =
`🐒 *Monkey Tower*

Bet: *₹${bet.toFixed(2)}*
Balance: *₹${balance.toFixed(2)}*`;

// ✅ Prepare message options
let isGroup = chat.chat_type !== "private";
let messageOptions = {
  chat_id: chat.chatid,
  text: messageText,
  parse_mode: "Markdown",
  reply_markup: { inline_keyboard: [controlRow, modeRow, ...grid, rulesRow] }
};

if (isGroup && request.message_id) {
  messageOptions.reply_to_message_id = request.message_id;
}

// ✅ Send or edit message with fallback
if (request && request.message && request.message.message_id) {
  try {
    Api.editMessageText({ ...messageOptions, message_id: request.message.message_id });
  } catch (e) {
    Api.sendMessage(messageOptions);
  }
} else {
  Api.sendMessage(messageOptions);
}
