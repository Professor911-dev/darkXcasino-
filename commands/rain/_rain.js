/*CMD
  command: /rain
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

// CMD: /rain

let adminId = 6968869222;

if (user.telegramid != adminId) {
  let replyOptions = {};
  if (chat.chat_type !== "private" && request && request.message_id) {
    replyOptions.reply_to_message_id = request.message_id;
  }
  Bot.sendMessage("❌ *Access denied.*", replyOptions);
  return;
}

let input = params;
if (!input) {
  return Bot.sendMessage("❌ Usage:\n/rain <amount> <duration> <wager>\nExample:\n/rain 10 5m 20");
}

let parts = input.split(" ");
if (parts.length < 3) {
  return Bot.sendMessage("❌ Usage:\n/rain <amount> <duration> <wager>\nExample:\n/rain 10 5m 20");
}

let amount = parseFloat(parts[0]);
let durationText = parts[1]; // like '5m'
let wager = parseFloat(parts[2]);

if (isNaN(amount) || isNaN(wager) || amount <= 0 || wager < 0) {
  return Bot.sendMessage("❌ Invalid amount or wager.");
}

let duration = 0;
if (durationText.endsWith("m")) {
  duration = parseInt(durationText.slice(0, -1));
} else {
  duration = parseInt(durationText);
}

if (isNaN(duration) || duration <= 0) {
  return Bot.sendMessage("❌ Invalid duration. Use format like 5m");
}

let endTime = Date.now() + duration * 60 * 1000;

let rain = {
  host: user.first_name || user.username || user.telegramid,
  host_id: user.telegramid,
  amount: amount,
  wager: wager,
  duration: duration,
  endsAt: endTime,
  participants: []
};

Bot.setProperty("active_rain", rain, "json");

let text = 
`*🌧️ ₹${amount} Rain Started!*

*Hosted by*: ${rain.host}
*Wager Required*: ₹${wager}
*Ends in*: ${duration} minutes

Click *Participate* below to join!`;

Bot.sendInlineKeyboard(
  [[{ title: "🌧️ Participate", command: "participate_rain" }]],
  text
);

Bot.run({
  command: "auto_end_rain",
  run_after: duration * 60
});
