/*CMD
  command: tralSelect
  help: 
  need_reply: false
  auto_retry_time: 
  folder: New Game

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let gridSize = User.getProperty("treasure_grid");
let bet = User.getProperty("treasure_bet");
let trapCount = parseInt(message);

User.setProperty("treasure_traps", trapCount, "integer");

// Initialize board
let totalBoxes = gridSize === "3x3" ? 9 : 16;
let board = Array(totalBoxes).fill("safe");

// Randomize traps
let placed = 0;
while (placed < trapCount) {
  let i = Math.floor(Math.random() * totalBoxes);
  if (board[i] === "safe") {
    board[i] = "trap";
    placed++;
  }
}

User.setProperty("treasure_board", board, "json");
User.setProperty("treasure_opened", [], "json");

Bot.runCommand("treasureGame");
