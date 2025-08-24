/*CMD
  command: /reveal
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

// 🔹 Command: /reveal

let index = parseInt(request.data.split(" ")[1]);

let userId = request.from.id;
if (userId !== user.telegramid) {
  return Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Not your game!",
    show_alert: true
  });
}

let bet = User.getProperty("mines_bet");
let mines = User.getProperty("mines_mines");
let revealed = User.getProperty("mines_revealed");
let multiplier = User.getProperty("mines_multiplier");

if (!bet || !mines || !revealed || !multiplier) {
  return Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ No active game found. Start with /mines <amount>",
    show_alert: true
  });
}

// ❗ Already revealed?
if (revealed.includes(index)) return;

revealed.push(index);
User.setProperty("mines_revealed", revealed, "json");

if (mines.includes(index)) {
  // 💥 Game Over
  User.setProperty("mines_bet", null);
  User.setProperty("mines_mines", null);
  User.setProperty("mines_revealed", null);
  User.setProperty("mines_multiplier", null);

  return Api.editMessageText({
    chat_id: chat.chatid,
    message_id: request.message.message_id,
    text: `💥 <b>You hit a mine!</b>\n\n❌ You lost $${bet.toFixed(2)}`,
    parse_mode: "HTML"
  });
}

// 🐒 Safe
multiplier += 0.25;
User.setProperty("mines_multiplier", multiplier, "float");

function renderUpdatedGrid() {
  let buttons = [];
  for (let i = 0; i < 25; i++) {
    let row = Math.floor(i / 5);
    if (!buttons[row]) buttons[row] = [];

    let label = revealed.includes(i) ? "🐒" : "❓";
    buttons[row].push({ text: label, callback_data: `/reveal ${i}` });
  }
  buttons.push([{ text: "💸 Cashout", callback_data: `/cashout` }]);
  return buttons;
}

Api.editMessageText({
  chat_id: chat.chatid,
  message_id: request.message.message_id,
  text: `✅ <b>Safe!</b>\n\n💰 Bet: $${bet}\n💹 Multiplier: x${multiplier.toFixed(2)}\n🐒 Picks: ${revealed.length}`,
  parse_mode: "HTML",
  reply_markup: { inline_keyboard: renderUpdatedGrid() }
});
