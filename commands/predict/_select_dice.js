/*CMD
  command: /select_dice
  help: 
  need_reply: false
  auto_retry_time: 
  folder: predict

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// /select_dice <num>

// ✅ Restrict only owner can use
let stored = User.getProperty("dice_pred");
if (!stored || stored.owner_id !== user.telegramid) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Not your game.",
    show_alert: false
  });
  return;
}

// Check if message exists
if (!request.message) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Tap again.",
    show_alert: false
  });
  return;
}

// Parse tapped number
let num = parseInt(params[0]);
if (isNaN(num) || num < 1 || num > 6) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Invalid number.",
    show_alert: false
  });
  return;
}

if (!Array.isArray(stored.selected)) stored.selected = [];
let selected = stored.selected;
let idx = selected.indexOf(num);

// Toggle selection
if (idx > -1) {
  selected.splice(idx, 1); // unselect
} else {
  if (selected.length >= 5) {
    Api.answerCallbackQuery({
      callback_query_id: request.id,
      text: "❌ Max 5 numbers allowed.",
      show_alert: false
    });
    return;
  }
  selected.push(num); // select
}

User.setProperty("dice_pred", stored, "json");

// Calculate multiplier
let count = selected.length;
let multiplier =
  count === 1 ? 5.76 :
  count === 2 ? 2.88 :
  count === 3 ? 1.92 :
  count === 4 ? 1.44 :
  count === 5 ? 1.15 :
  1.00;

// Get balance
let balance = Libs.ResourcesLib.userRes("balance").value().toFixed(2);

// Build keyboard
function getKeyboard(selArr, bet) {
  return {
    inline_keyboard: [
      Array.from({ length: 6 }, (_, i) => {
        let n = i + 1;
        return { text: selArr.includes(n) ? `${n} ✅` : `${n}`, callback_data: `/select_dice ${n}` };
      }),
      [
        { text: "Half Bet", callback_data: "/half_bet" },
        { text: `Bet: ₹${bet.toFixed(2)}`, callback_data: "/bet_amount" },
        { text: "Double Bet", callback_data: "/double_bet" }
      ],
      [
        { text: "⬅️", callback_data: "/mode_left" },
        { text: "Mode: 🎲", callback_data: "/mode_current" },
        { text: "➡️", callback_data: "/mode_right" }
      ],
      [
        { text: "⬅️ Back", callback_data: "/back_menu" },
        { text: "✅ Start", callback_data: "/start_dice" }
      ]
    ]
  };
}

// Edit message
let msgId = User.getProperty("dice_pred_msg");
if (!msgId) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Session expired. Use /predict again.",
    show_alert: false
  });
  return;
}

Api.editMessageText({
  chat_id: chat.chatid,
  message_id: msgId,
  text:
    `🎲 *DiceDice Prediction\n\n*` +
    `balance: *₹${balance}\n*` +
    `Multiplier: *${multiplier.toFixed(2)}x\n\n*` +
    `Make your prediction:`,
  parse_mode: "Markdown",
  reply_markup: getKeyboard(selected, stored.bet)
});
