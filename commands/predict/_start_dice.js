/*CMD
  command: /start_dice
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

let stored = User.getProperty("dice_pred");

// ✅ Restrict only owner can use
let msgId = User.getProperty("dice_pred_msg");
if (!msgId) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Not Your Game.",
    show_alert: false
  });
  return;
}

if (!stored.selected || stored.selected.length === 0) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Select at least 1 number first.",
    show_alert: true
  });
  return;
}

let bet = stored.bet || 1.00;
let balanceRes = Libs.ResourcesLib.userRes("balance");

if (bet > balanceRes.value()) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Not enough balance.",
    show_alert: false
  });
  return;
}

// Deduct bet BEFORE rolling
balanceRes.remove(bet);

// Send dice
Api.sendDice({
  emoji: "🎲",
  on_result: "/dice_result"
});
