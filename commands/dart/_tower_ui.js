/*CMD
  command: /tower_ui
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

// /tower_ui

let game = User.getProperty("dragon");
if (!game || game.status !== "playing") return;

let msg = `🐉 *Dragon Tower*\n\n🎮 Mode: ${game.mode.toUpperCase()}\n💰 Bet: $${game.bet.toFixed(2)}\n📈 Multiplier: ${(1 + game.level * 0.5).toFixed(2)}x\n\nMake your move:\n`;

let keyboard = [];

for (let row = 4; row >= 0; row--) {
  let btnRow = [];
  for (let col = 0; col < 5; col++) {
    let display = "⬜";
    if (row < game.level) {
      display = game.picks[row] === col ? "✅" : "⬛";
    } else if (row === game.level) {
      display = "⬜";
    } else {
      display = "➖";
    }

    let cb = row === game.level ? `/tower_pick ${row} ${col}` : "/noop";
    btnRow.push({ text: display, callback_data: cb });
  }
  keyboard.push(btnRow);
}

keyboard.push([
  { text: "💸 Cashout", callback_data: "/tower_cashout" },
  { text: "🔁 Restart", callback_data: `/tower ${game.bet} ${game.mode}` }
]);

Api.sendMessage({
  text: msg,
  parse_mode: "Markdown",
  reply_markup: { inline_keyboard: keyboard }
});
