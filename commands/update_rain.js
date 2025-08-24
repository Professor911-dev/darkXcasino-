/*CMD
  command: update_rain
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

let rain = Bot.getProperty("active_rain");
if (!rain) return;

let timeLeft = rain.endsAt - Date.now();
if (timeLeft <= 0) return;

function formatRainText(rainData) {
  let remainingSec = Math.floor((rainData.endsAt - Date.now()) / 1000);
  let min = Math.floor(remainingSec / 60);
  let sec = remainingSec % 60;

  return `*$${rainData.amount} Rain Started!*

*Hosted by:* ${rainData.host}
*Requirements:* $20 wagered in last 7 days
*Ends in:* ${min}m ${sec}s
*Participants:* ${rainData.participants.length}

Click Participate below to join!`;
}

Api.editMessageText({
  message_id: rain.message_id,
  chat_id: rain.chat_id,
  text: formatRainText(rain),
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: [[{ text: "Participate", callback_data: "participate_rain" }]]
  }
});

Bot.run({ command: "update_rain", run_after: 10 });
