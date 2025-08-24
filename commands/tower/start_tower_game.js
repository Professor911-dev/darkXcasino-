/*CMD
  command: start_tower_game
  help: 
  need_reply: false
  auto_retry_time: 
  folder: tower

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// 🔹 Command: /tower [amount|half|all]

// ❌ Removed "Not your game" check from here completely

let args = params ? params.trim().toLowerCase() : "";
var balance = Libs.ResourcesLib.userRes("balance").value();
if (isNaN(balance)) { balance = 0; }

var bet = User.getProperty("tower_bet") || 0.50;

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
      return Api.sendMessage({
        text: "❌ Invalid amount.\n\nUse:\n• `/tower 1.5`\n• `/tower half`\n• `/tower all`",
        parse_mode: "Markdown"
      });
    }
  }
  if (bet > balance) {
    return Api.sendMessage({
      text: "❌ Insufficient balance for this bet.",
      parse_mode: "Markdown"
    });
  }
  User.setProperty("tower_bet", bet);
}

// ✅ Get mode and determine tiles per row
var mode = User.getProperty("tower_mode") || "Medium";
var modeIcon = mode === "Easy" ? "🟢" : mode === "Medium" ? "🟡" : "🔴";
let tilesPerRow = mode === "Easy" ? 4 : mode === "Hard" ? 2 : 3;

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
let controlRow = [
  { text: "ℹ️ Rules", callback_data: "/tower_rules" }
];

let modeRow = [
  { text: "⬅️", callback_data: "/tower_mode_left1" },
  { text: `${modeIcon} ${mode}`, callback_data: "/tower_mode_toggle" },
  { text: "➡️", callback_data: "/tower_mode_right2" }
];

let rulesRow = [
  { text: "✅ Start Game", callback_data: "/tower_startb" },
  {text: "⬅️ Back" , callback_data:"/towerok" }
];

// ✅ Message
let messageText =
`🐒 *Monkey Tower*

Bet: *$${bet.toFixed(2)}*
Balance: *$${balance.toFixed(2)}*`;

if (request && request.message && request.message.message_id) {
  Api.editMessageText({
    chat_id: chat.chatid,
    message_id: request.message.message_id,
    text: messageText,
    parse_mode: "Markdown",
    reply_markup: { inline_keyboard: [controlRow, modeRow, ...grid, rulesRow] }
  });
} else {
  Api.sendMessage({
    text: messageText,
    parse_mode: "Markdown",
    reply_markup: { inline_keyboard: [controlRow, modeRow, ...grid, rulesRow] }
  });
}
