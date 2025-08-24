/*CMD
  command: /stop_rain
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

// CMD: /stoprain

if (user.telegramid !== 5075000706) {
  return Bot.sendMessage("❌ Only admin can stop the rain.");
}

// Clear scheduled loop
Bot.clearRunAfter({ command: "/rain_loop" });

Bot.sendMessage("🌧️ Rain has been stopped.");
