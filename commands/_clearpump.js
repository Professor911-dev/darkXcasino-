/*CMD
  command: /clearpump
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

// 🔘 Command: /clearpump
if (!User.getProperty("inPumpGame")) {
  return Bot.sendMessage("✅ Koi active pump game nahi hai.");
}

User.setProperty("inPumpGame", false, "boolean");
User.setProperty("pumpAmount", 0, "float");
User.setProperty("pumpMultiplier", 0, "float");

Bot.sendMessage("🧹 Pump game reset ho gaya bhai. Ab naya start kar sakta hai.");
