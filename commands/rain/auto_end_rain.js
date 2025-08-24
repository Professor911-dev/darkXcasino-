/*CMD
  command: auto_end_rain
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

// CMD: auto_end_rain

let rain = Bot.getProperty("active_rain");
if (!rain) { return; }

if (rain.participants.length === 0) {
  Bot.sendMessage(`🌧️ *₹${rain.amount} Rain Ended!*\n\nNo participants joined.\n\n*Hosted by:* ${rain.host}`, { parse_mode: "Markdown" });
  Bot.setProperty("active_rain", null, "json");
  return;
}

let share = rain.amount / rain.participants.length;
let participantList = "";

rain.participants.forEach(p => {
  Libs.ResourcesLib.anotherUserRes("balance", p.id).add(share);
  participantList += `• ${p.name} (₹${share.toFixed(2)})\n`;
  Bot.sendMessageToChatWithId(
    p.id,
    `🎉 You received *₹${share.toFixed(2)}* from the rain hosted by *${rain.host}*! 🌧️`,
    { parse_mode: "Markdown" }
  );
});

Bot.sendMessage(
  `🌧️ *₹${rain.amount} Rain Ended!*\n\n*Hosted by:* ${rain.host}\n\n*Participants (${rain.participants.length}):*\n${participantList}\n\nEach received *₹${share.toFixed(2)}*.`,
  { parse_mode: "Markdown" }
);

Bot.setProperty("active_rain", null, "json");
