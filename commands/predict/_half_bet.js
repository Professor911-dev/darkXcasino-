/*CMD
  command: /half_bet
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

let stored = User.getProperty("dice_pred") || { bet: 1.00, selected: [], owner_id: user.telegramid };
if (!Array.isArray(stored.selected)) stored.selected = [];

let balance = Libs.ResourcesLib.userRes("balance").value();
let newBet = +(stored.bet * 0.5).toFixed(2);

// ✅ Restrict to owner only
if (stored.owner_id !== user.telegramid) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Not your game.",
    show_alert: false
  });
  return;
}

// ✅ Minimum bet check
if (newBet < 0.5) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Minimum bet is $0.50.",
    show_alert: false
  });
  return;
}

// ✅ Balance check
if (newBet > balance) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Not enough balance.",
    show_alert: false
  });
  return;
}

// ✅ Save updated bet
stored.bet = newBet;
User.setProperty("dice_pred", stored, "json");

// ✅ Retrieve message ID
let msgId = User.getProperty("dice_pred_msg");
if (!msgId) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Session expired. Use /predict again.",
    show_alert: false
  });
  return;
}

// ✅ Answer callback to keep button responsive
Api.answerCallbackQuery({
  callback_query_id: request.id
});

// ✅ Update ONLY the Bet button amount, preserving everything else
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

// ✅ Edit only the keyboard, not the text
Api.editMessageReplyMarkup({
  chat_id: chat.chatid,
  message_id: msgId,
  reply_markup: getKeyboard(stored.selected, stored.bet)
});
