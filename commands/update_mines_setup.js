/*CMD
  command: update_mines_setup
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

let bet = User.getProperty("mine_bet") || 100;
let grid = User.getProperty("grid_size") || 5;
let mines = User.getProperty("mine_count") || 3;

function mark(val, selected) {
  return val == selected ? "✅ " + val : val;
}

let keyboard = [
  [
    { text: mark("2", grid), command: "set_grid 2" },
    { text: mark("3", grid), command: "set_grid 3" },
    { text: mark("4", grid), command: "set_grid 4" },
    { text: mark("5", grid), command: "set_grid 5" },
    { text: mark("6", grid), command: "set_grid 6" }
  ],
  [
    { text: mark("2 💣", mines), command: "set_mines 2" },
    { text: mark("3 💣", mines), command: "set_mines 3" },
    { text: mark("4 💣", mines), command: "set_mines 4" },
    { text: mark("5 💣", mines), command: "set_mines 5" },
    { text: mark("6 💣", mines), command: "set_mines 6" }
  ],
  [
    { text: mark("$10", bet), command: "set_bet 10" },
    { text: mark("$50", bet), command: "set_bet 50" },
    { text: mark("$100", bet), command: "set_bet 100" }
  ],
  [
    { text: mark("$500", bet), command: "set_bet 500" },
    { text: mark("$1000", bet), command: "set_bet 1000" },
    { text: mark("ALL IN", bet), command: "set_bet all" }
  ],
  [
    { text: "✅ Start", command: "start_mines" }
  ]
];

let msg = `🎮 *Mines Setup*

💸 *Bet:* \`$${bet}\`
📐 *Grid:* \`${grid}x${grid}\`
💣 *Mines:* \`${mines}\``;

let msgId = User.getProperty("mines_msg_id");
let chatId = User.getProperty("mines_chat_id");

if (msgId && chatId) {
  Api.editMessageText({
    chat_id: chatId,
    message_id: msgId,
    text: msg,
    parse_mode: "Markdown",
    reply_markup: { inline_keyboard: keyboard }
  });
} else {
  Bot.sendInlineKeyboard(keyboard, msg, { parse_mode: "Markdown" });
}
