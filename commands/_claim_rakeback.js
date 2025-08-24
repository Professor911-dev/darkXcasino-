/*CMD
  command: /claim_rakeback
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

// Command: /claim_rakeback userId amount

let data = params.split(" ");
let userId = data[0];
let dynamicRakeback = parseFloat(data[1]);

if (user.telegramid.toString() !== userId) {
  return Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "⚠️ This rakeback isn't yours!"
  });
}

if (dynamicRakeback <= 0) {
  return Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ You have no rakeback to claim."
  });
}

// ✅ Cooldown check
let lastClaimTimeKey = "rakeback_time_" + user.telegramid;
let lastClaimTime = Bot.getProperty(lastClaimTimeKey, 0);
let now = new Date().getTime();
let cooldown = 24 * 60 * 60 * 1000; // 24 hours

let timePassed = now - lastClaimTime;
if (timePassed < cooldown) {
  let timeLeft = cooldown - timePassed;
  let hours = Math.floor(timeLeft / (1000 * 60 * 60));
  let minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
  let seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

  return Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: `⏳ You can claim again in ${hours}h ${minutes}m ${seconds}s.`,
    show_alert: false
  });
}

// ✅ Credit to balance
Libs.ResourcesLib.userRes("balance").add(dynamicRakeback);

// ✅ Reset rakeback
let rakebackKey = "rakeback_" + user.telegramid;
Libs.ResourcesLib.userRes(rakebackKey).set(0);

// ✅ Set new cooldown time
Bot.setProperty(lastClaimTimeKey, now, "integer");

// ✅ Popup confirmation ONLY
Api.answerCallbackQuery({
  callback_query_id: request.id,
  text: `✅ Bonus Credited\n💰 ₹${dynamicRakeback.toFixed(2)} added to your balance!`,
  show_alert: false
});
