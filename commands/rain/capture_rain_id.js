/*CMD
  command: capture_rain_id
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

// CMD: capture_rain_id

let rain_channel = options.rain_channel;

if (!options.result || !options.result.message_id || !options.result.chat || !options.result.chat.id) {
  Bot.sendMessage("❌ Could not capture rain message ID. Please ensure bot is admin in the channel.");
  return;
}

let rain = {
  host: user.first_name || user.username || user.telegramid,
  host_id: user.telegramid,
  amount: options.amount,
  endsAt: options.endTime,
  participants: [],
  message_id: options.result.message_id,
  chat_id: options.result.chat.id // ✅ channel id
};

Bot.setProperty("active_rain", rain, "json");

// schedule updates
Bot.run({ command: "rain_updater", run_after: 5 });

let duration_seconds = Math.floor((options.endTime - Date.now()) / 1000);
Bot.run({ command: "auto_end_rain", run_after: duration_seconds });

Bot.sendMessage("✅ Rain started in your channel successfully!");
