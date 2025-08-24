/*CMD
  command: rain_updater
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

// CMD: rain_updater

let rain = Bot.getProperty("active_rain");
if (!rain) { return; }

let timeLeft = Math.max(0, Math.floor((rain.endsAt - Date.now()) / 1000));
let minutes = Math.floor(timeLeft / 60);
let seconds = timeLeft % 60;
let timeStr = `${minutes}m ${seconds}s`;

Api.editMessageText({
  chat_id: rain.chat_id, // ✅ specify chat_id explicitly
  message_id: rain.message_id,
  text:
    `🌧️ *$${rain.amount} Rain Started!*\n\n` +
    `*Hosted by:* ${rain.host}\n\n` +
    `Click *Participate* below to join.\n\n` +
    `*Requirements:* $20 wagered in last 7 days\n` +
    `*Ends in:* ${timeStr}\n` +
    `*Participants:* ${rain.participants.length}`,
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: [
      [{ text: "🌧️ Participate", callback_data: "participate_rain" }]
    ]
  }
});

if (timeLeft > 0) {
  Bot.run({
    command: "rain_updater",
    run_after: 5
  });
}
