/*CMD
  command: /reset_all_vipcooldown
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

let adminID = 5075000706;

if (user.telegramid != adminID) {
  return Bot.sendMessage("❌ You are not authorized.");
}

Bot.runAll({
  command: "resetUserCooldown"
});

Bot.sendMessage("✅ Weekly VIP cooldown reset for all users.");
