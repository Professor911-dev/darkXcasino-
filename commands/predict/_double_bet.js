/*CMD
  command: /double_bet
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

// ✅ Restrict to game owner only in group
if (stored.owner_id !== user.telegramid) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Not your game.",
    show_alert: false
  });
  return;
}

let balance = Libs.ResourcesLib.userRes("balance").value();
let fixedMaxBet = Bot.getProperty("predict_maxbet") || 20; // default 20
let newBet = +(stored.bet * 2).toFixed(2);

// ✅ Check sufficient balance
if (newBet > balance) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Not enough balance to double.",
    show_alert: false
  });
  return;
}

// ✅ Check max bet
if (newBet > fixedMaxBet) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: `❌ Max bet allowed is ₹${fixedMaxBet}`,
    show_alert: false
  });
  return;
}

// ✅ Update bet only
stored.bet = newBet;
User.setProperty("dice_pred", stored, "json");

// ✅ Get message ID
let msgId = User.getProperty("dice_pred_msg");
if (!msgId) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Session expired. Use /predict again.",
    show_alert: false
  });
  return;
}

// ✅ Respond to keep button snappy
Api.answerCallbackQuery({
  callback_query_id: request.id
});

// ✅ Update only the Bet button visually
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

// ✅ Cleanly edit only the keyboard, not the text, so it doesn’t flicker
Api.editMessageReplyMarkup({
  chat_id: chat.chatid,
  message_id: msgId,
  reply_markup: getKeyboard(stored.selected, stored.bet)
});
