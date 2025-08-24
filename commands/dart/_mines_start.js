/*CMD
  command: /mines_start
  help: 
  need_reply: false
  auto_retry_time: 
  folder: dart

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/** COMMAND: /mines_start */

let grid = User.getProperty("grid") || 5;
let mines = User.getProperty("mines") || 2;
let bet = User.getProperty("mine_bet");
let balance = Libs.ResourcesLib.userRes("balance");

// Validate
if (!bet || bet <= 0 || balance.value() < bet) {
  return Bot.sendMessage("❌ Invalid bet or insufficient balance.");
}

// Generate random mine positions
let totalTiles = grid * grid;
let mineIndices = [];
while (mineIndices.length < mines) {
  let idx = Math.floor(Math.random() * totalTiles);
  if (!mineIndices.includes(idx)) mineIndices.push(idx);
}

// Store game session
let gameData = {
  grid: grid,
  mines: mines,
  bet: bet,
  opened: [],
  mineIndices: mineIndices,
  multiplier: 1.00
};
User.setProperty("mines_game", gameData, "json");

// UI function
function makeGrid(grid, opened) {
  let buttons = [];
  for (let row = 0; row < grid; row++) {
    let line = [];
    for (let col = 0; col < grid; col++) {
      let idx = row * grid + col;
      let label = opened.includes(idx) ? "✅" : "❔";
      line.push({ text: label, callback_data: "tile_" + idx });
    }
    buttons.push(line);
  }
  buttons.push([{ text: "💸 Cashout", callback_data: "cashout_mines" }]);
  return buttons;
}

// Send game message
Api.sendMessage({
  text: `🎮 *Mines Game Started!*\n\n💣 Mines: ${mines}\n📐 Grid: ${grid}x${grid}\n💰 Bet: $${bet.toFixed(4)}\n\n👆 Tap a tile to start!`,
  parse_mode: "Markdown",
  reply_markup: { inline_keyboard: makeGrid(grid, []) }
});
