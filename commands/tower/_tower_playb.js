/*CMD
  command: /tower_playb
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

// 🔹 Command: /tower_play

// ✅ If no active game, auto send /tower
if (!User.getProperty("tower_active")) {
  Bot.runCommand("start_tower_game");
  return;
}

var bet = User.getProperty("tower_bet") || 1.00;
var mode = User.getProperty("tower_mode") || "Medium";
var tilesPerRow = mode === "Easy" ? 4 : mode === "Hard" ? 2 : 3;
var level = User.getProperty("tower_level") || 0;
var multiplier = User.getProperty("tower_multiplier") || 1.0;
var opened = User.getProperty("tower_opened") || [];

// ✅ Determine multiplier per level
let multipliers = [1.20, 1.50, 2.00, 3.00, 5.00, 8.00, 12.00, 18.00, 30.00];
multiplier = multipliers[level] || (multiplier * 1.5);

// ✅ Build the tile grid
let grid = [];
for (let r = 0; r < 9; r++) {
  let row = [];
  for (let c = 0; c < tilesPerRow; c++) {
    let isOpened = opened.find(p => p[0] === r && p[1] === c);
    if (isOpened) {
      row.push({ text: isOpened[2], callback_data: "ignore" });
    } else if (r === level) {
      row.push({ text: "⠀", callback_data: `/tower_start_grid ${r}_${c}` });  // ✅ FIXED HERE
    } else {
      row.push({ text: "⠀", callback_data: "ignore" });
    }
  }
  grid.unshift(row);
}

// ✅ Buttons
let rulesRow = [
  { text: "ℹ️ Rules", callback_data: "/tower_rules" }
];

let modeRow = [
  { text: "🚫", callback_data: "ignore" },
  { text: `${mode === "Easy" ? "🟢" : mode === "Medium" ? "🟡" : "🔴"} ${mode}`, callback_data: "ignore" },
  { text: "🚫", callback_data: "ignore" }
];

let controlRow = [
  { text: `💰 Cashout $${(bet * multiplier).toFixed(2)}`, callback_data: "/tower_cashout_grid" }  // ✅ Update if your cashout handler uses _grid
];

// ✅ Display message
let messageText =
`🐒 *Monkey Tower*

🌴 Safe! Keep climbing for bigger rewards.

Bet: *$${bet.toFixed(2)}*`;

Api.editMessageText({
  chat_id: chat.chatid,
  message_id: request.message.message_id,
  text: messageText,
  parse_mode: "Markdown",
  reply_markup: { inline_keyboard: [rulesRow, modeRow, ...grid, controlRow] }
});
