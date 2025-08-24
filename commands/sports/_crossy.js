/*CMD
  command: /crossy
  help: 
  need_reply: false
  auto_retry_time: 
  folder: sports

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// CMD: /crossy

let balance = Libs.ResourcesLib.userRes("balance");
let bet = 1.0;

if (balance.value() < bet) {
  Bot.sendMessage("❌ You need at least $1 to play.");
  return;
}

balance.remove(bet);

// Store game data
let gameData = {
  row: 0,
  columns: 3,
  position: 1,
  goal: 5,
  bet: bet
};
Bot.setProperty("crossy_" + user.telegramid, JSON.stringify(gameData), "json");

let buttons = [
  [{ text: "⬅️ Left", callback_data: "/crossy_left" }, { text: "➡️ Right", callback_data: "/crossy_right" }],
  [{ text: "💰 Cashout", callback_data: "/crossy_cashout" }]
];

Api.sendMessage({
  text: "🚦 *Crossy Game Started!*\nMove left or right to cross the road!\n\nUse the buttons below to move:",
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: buttons
  }
});
