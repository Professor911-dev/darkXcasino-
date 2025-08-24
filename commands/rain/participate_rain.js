/*CMD
  command: participate_rain
  help: 
  need_reply: false
  auto_retry_time: 
  folder: rain

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// CMD: participate_rain

let rain = Bot.getProperty("active_rain");
if (!rain) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "🚫 No active rain at the moment.",
    show_alert: false
  });
  return;
}

if (Date.now() > rain.endsAt) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "⏳ Rain has already ended.",
    show_alert: false
  });
  return;
}

// Check if already joined
if (rain.participants.some(p => p.id === user.telegramid)) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "✅ You already joined this rain.",
    show_alert: false
  });
  return;
}

// Check wager requirement
let totalWageredRes = Libs.ResourcesLib.anotherUserRes("totalWagered", user.telegramid);
let totalWagered = totalWageredRes.value();

if (totalWagered < rain.wager) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: `🚫 You need to wager at least ₹${rain.wager} to join this rain.\n\n💸 Your Total Wagered: ₹${totalWagered.toFixed(2)}`,
    show_alert: true
  });
  return;
}

// Add participant
rain.participants.push({
  id: user.telegramid,
  name: user.first_name || user.username || `User_${user.telegramid}`
});
Bot.setProperty("active_rain", rain, "json");

Api.answerCallbackQuery({
  callback_query_id: request.id,
  text: "✅ You have joined the rain! Good luck!",
  show_alert: false
});
