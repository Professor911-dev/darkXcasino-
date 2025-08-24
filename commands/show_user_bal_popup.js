/*CMD
  command: show_user_bal_popup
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

// CMD: show_user_bal_popup

let adminID = ["5075000706", "6968869222"]; // dono IDs string me

if (!adminID.includes(String(user.telegramid))) {
  return Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "🚫 Access denied.",
    show_alert: false
  });
}

let target_id = Bot.getProperty("popup_bal_uid_" + user.telegramid);
if (!target_id) {
  return Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "⚠️ No user linked.",
    show_alert: true
  });
}

let balance = Libs.ResourcesLib.anotherUserRes("balance", target_id).value();
let bal = balance.toFixed(2);

Api.answerCallbackQuery({
  callback_query_id: request.id,
  text: `💰 Balance: ₹${bal}`,
  show_alert: true
});
