/*CMD
  command: /tower_pick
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

// 🔹 Command: /tower_pick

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
  return Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Game not active.",
    show_alert: false
  });
}

let bet = User.getProperty("tower_bet") || 1.00;
let mode = User.getProperty("tower_mode") || "Medium";
let level = User.getProperty("tower_level") || 0;
let multiplier = User.getProperty("tower_multiplier") || 1.0;
let opened = User.getProperty("tower_opened") || [];

// Balance resources
let balance = Libs.ResourcesLib.userRes("balance");
let houseBal = Libs.ResourcesLib.anotherChatRes("house_balance", "global");

// Set tiles per row and multipliers
let tilesPerRow, multipliers;
if (mode === "Easy") {
  tilesPerRow = 4;
  multipliers = [1.10, 1.25, 1.40, 1.60, 1.85, 2.15, 2.50, 2.90, 3.40];
} else if (mode === "Medium") {
  tilesPerRow = 3;
  multipliers = [1.20, 1.50, 2.00, 3.00, 5.00, 8.00, 12.00, 18.00, 30.00];
} else {
  tilesPerRow = 2;
  multipliers = [1.50, 2.00, 3.00, 5.00, 8.00, 12.00, 18.00, 30.00, 50.00];
}

multiplier = multipliers[level] || (multiplier * 1.5);

let data = params.split("_");
let rowIdx = parseInt(data[0]);
let colIdx = parseInt(data[1]);

if (rowIdx !== level) {
  return Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Select in the current row only.",
    show_alert: false
  });
}

// Place mines
let mines = mode === "Easy" ? 1 : mode === "Medium" ? 1 : 2;
let minePositions = [];
while (minePositions.length < mines) {
  let pos = Math.floor(Math.random() * tilesPerRow);
  if (!minePositions.includes(pos)) minePositions.push(pos);
}

let isMine = minePositions.includes(colIdx);

if (isMine) {
  // LOSS
  opened.push([rowIdx, colIdx, "🐍"]);
  User.setProperty("tower_active", false, "bool");
  User.setProperty("tower_level", 0, "integer");
  User.setProperty("tower_multiplier", 1.0, "float");
  User.setProperty("tower_opened", JSON.stringify([]), "json");
  User.setProperty("tower_can_cashout", false, "bool");

  // 💰 Add bet to house
  houseBal.add(bet);

  // Stats
  let gamesPlayed = Libs.ResourcesLib.anotherUserRes("gamePlayed", user.telegramid);
  let totalWagered = Libs.ResourcesLib.anotherUserRes("totalWagered", user.telegramid);
  gamesPlayed.add(1);
  totalWagered.add(bet);

  // History
  let gameHistoryKey = "game_history_" + user.telegramid;
  let history = Bot.getProperty(gameHistoryKey) || [];
  history.push({
    game: "Tower",
    bet: bet,
    payout: 0,
    multiplier: multiplier,
    result: "Loss",
    date: new Date().toISOString().split("T")[0]
  });
  if (history.length > 50) history.shift();
  Bot.setProperty(gameHistoryKey, history, "json");

} else {
  // SAFE TILE
  opened.push([rowIdx, colIdx, "🌴"]);
  level += 1;
  User.setProperty("tower_level", level, "integer");
  User.setProperty("tower_multiplier", multiplier, "float");
  User.setProperty("tower_can_cashout", true, "bool");

  if (level >= 9) {
    // WIN - reached top
    let payout = +(bet * multiplier).toFixed(2);
    balance.add(payout);
    houseBal.remove(payout);

    User.setProperty("tower_active", false, "bool");
    User.setProperty("tower_level", 0, "integer");
    User.setProperty("tower_multiplier", 1.0, "float");
    User.setProperty("tower_opened", JSON.stringify([]), "json");
    User.setProperty("tower_can_cashout", false, "bool");

    // Stats
    let gamesPlayed = Libs.ResourcesLib.anotherUserRes("gamePlayed", user.telegramid);
    let gameWin = Libs.ResourcesLib.anotherUserRes("gameWin", user.telegramid);
    let totalWagered = Libs.ResourcesLib.anotherUserRes("totalWagered", user.telegramid);
    let totalWon = Libs.ResourcesLib.anotherUserRes("totalWon", user.telegramid);
    gamesPlayed.add(1);
    gameWin.add(1);
    totalWagered.add(bet);
    totalWon.add(payout);

    // History
    let gameHistoryKey = "game_history_" + user.telegramid;
    let history = Bot.getProperty(gameHistoryKey) || [];
    history.push({
      game: "Tower",
      bet: bet,
      payout: payout,
      multiplier: multiplier,
      result: "Win",
      date: new Date().toISOString().split("T")[0]
    });
    if (history.length > 50) history.shift();
    Bot.setProperty(gameHistoryKey, history, "json");

    return Api.editMessageText({
      chat_id: chat.chatid,
      message_id: request.message.message_id,
      text: `🐒 *Monkey Tower*\n\n🍌 You reached the top and won!\n\nBet: *₹${bet.toFixed(2)}*\nWinnings: *₹${payout.toFixed(2)}*`,
      parse_mode: "Markdown"
    });
  }
}

User.setProperty("tower_opened", opened, "json");

// Build updated grid
let grid = [];
for (let r = 0; r < 9; r++) {
  let row = [];
  for (let c = 0; c < tilesPerRow; c++) {
    let cell = opened.find(p => p[0] === r && p[1] === c);
    if (cell) {
      row.push({ text: cell[2], callback_data: "ignore" });
    } else if (r === level && User.getProperty("tower_active")) {
      row.push({ text: "❇️⠀", callback_data: `/tower_pick ${r}_${c}` });
    } else {
      row.push({ text: "⠀", callback_data: "ignore" });
    }
  }
  grid.unshift(row);
}

// Buttons
let rulesRow = [{ text: "ℹ️ Rules", callback_data: "/tower_rules" }];
let modeRow = [
  { text: "🚫", callback_data: "ignore" },
  { text: `${mode === "Easy" ? "🟢" : mode === "Medium" ? "🟡" : "🔴"} ${mode}`, callback_data: "ignore" },
  { text: "🚫", callback_data: "ignore" }
];
let controlRow = [{
  text: User.getProperty("tower_active") ? `💰 Cashout ₹${(bet * multiplier).toFixed(2)}` : "✅ Play Again",
  callback_data: User.getProperty("tower_active") ? "/tower_cashout" : "/tower"
}];

// Message text
let messageText = isMine ?
  `🐒 *Monkey Tower*\n\n🐍 You hit a snake and lost.\n\nBet: *₹${bet.toFixed(2)}*` :
  `🐒 *Monkey Tower*\n\n🌴 Safe! Keep climbing for bigger rewards.\n\nBet: *₹${bet.toFixed(2)}*\nMultiplier: *${multiplier}x*`;

Api.editMessageText({
  chat_id: chat.chatid,
  message_id: request.message.message_id,
  text: messageText,
  parse_mode: "Markdown",
  reply_markup: { inline_keyboard: [rulesRow, modeRow, ...grid, controlRow] }
});
