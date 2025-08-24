/*CMD
  command: /tower_play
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

// ✅ GLOBAL LOCK: Allow only owner
let stored = Bot.getProperty("tower_data");
let active = Bot.getProperty("tower_active");

if (active && stored && stored.owner_id !== user.telegramid) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Not your game.",
    show_alert: false
  });
  return;
}

if (!User.getProperty("tower_active")) {
  Bot.runCommand("/tower");
  return;
}

var bet = User.getProperty("tower_bet") || 1.00;
var mode = User.getProperty("tower_mode") || "Medium";

let tilesPerRow, multipliers;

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

var level = User.getProperty("tower_level") || 0;
var multiplier = User.getProperty("tower_multiplier") || 1.0;

multiplier = multipliers[level] || (multiplier * 1.5);

var opened = User.getProperty("tower_opened") || [];

let grid = [];
for (let r = 0; r < 9; r++) {
  let row = [];
  for (let c = 0; c < tilesPerRow; c++) {
    let isOpened = opened.find(p => p[0] === r && p[1] === c);
    if (isOpened) {
      row.push({ text: isOpened[2], callback_data: "ignore" });
    } else if (r === level) {
      // Pehle click karne wali tile me ❇️ lagaya
      row.push({ text: "❇️⠀", callback_data: `/tower_pick ${r}_${c}` });
    } else {
      row.push({ text: "⠀", callback_data: "ignore" });
    }
  }
  grid.unshift(row);
}

let rulesRow = [
  { text: "ℹ️ Rules", callback_data: "/tower_rules" }
];

let modeRow = [
  { text: "🚫", callback_data: "ignore" },
  { text: `${mode === "Easy" ? "🟢" : mode === "Medium" ? "🟡" : "🔴"} ${mode}`, callback_data: "ignore" },
  { text: "🚫", callback_data: "ignore" }
];

let controlRow = [
  { text: `💰 Cashout ₹${(bet * multiplier).toFixed(2)}`, callback_data: "/tower_cashout" }
];

let messageText =
`🐒 *Monkey Tower*

🌴 Safe! Keep climbing for bigger rewards.

Bet: *₹${bet.toFixed(2)}*`;

Api.editMessageText({
  chat_id: chat.chatid,
  message_id: request.message.message_id,
  text: messageText,
  parse_mode: "Markdown",
  reply_markup: { inline_keyboard: [rulesRow, modeRow, ...grid, controlRow] }
});
