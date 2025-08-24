/*CMD
  command: /mines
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

/** COMMAND: /mines */

let balance = Libs.ResourcesLib.userRes("balance").value();
let selectedGrid = User.getProperty("grid") || 5;
let selectedMines = User.getProperty("mines") || 2;
let selectedBet = User.getProperty("mine_bet") || 0;

function mark(val, sel) {
  return val == sel ? val + " ✅" : val.toString();
}

function gridButtons() {
  let sizes = [2, 3, 4, 5, 6];
  return [sizes.map(v => ({
    text: mark(v, selectedGrid),
    callback_data: "/mines_callback grid_" + v
  }))];
}

function minesButtons() {
  let options = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  let row1 = options.slice(0, 5).map(v => ({
    text: mark(v, selectedMines),
    callback_data: "/mines_callback mines_" + v
  }));
  let row2 = options.slice(5).map(v => ({
    text: mark(v, selectedMines),
    callback_data: "/mines_callback mines_" + v
  }));
  return [row1, row2];
}

let betRows = [
  [
    { text: `$${(balance * 0.25).toFixed(4)} - 25%`, callback_data: "/mines_callback bet_25" },
    { text: `$${(balance * 0.5).toFixed(4)} - 50%`, callback_data: "/mines_callback bet_50" }
  ],
  [
    { text: `$${balance.toFixed(4)} - ALL IN`, callback_data: "/mines_callback bet_allin" }
  ],
  [
    { text: "🚀 Start", callback_data: "/mines_callback start_mines" }
  ]
];

Api.sendMessage({
  text: `🎮 *Mines* – provably fair [❓]\n\nMultiplier increases until you find a mine,\ncashout at anytime!\n\nBalance: *$${balance.toFixed(4)}*`,
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: [
      [{ text: "🟦 Grid Size", callback_data: "noop" }],
      ...gridButtons(),
      [{ text: "💣 Mines Count", callback_data: "noop" }],
      ...minesButtons(),
      [{ text: "💵 Bet Amount", callback_data: "noop" }],
      ...betRows
    ]
  }
});
