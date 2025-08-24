/*CMD
  command: /reload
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

// Command: /reload

let admin_id = 5075000706; // replace with your Telegram ID

if (user.telegramid != admin_id) {
  return Bot.sendMessage("🚫 You are not authorized to use this command.");
}

// ✅ Force an action to wake up bot if frozen
Bot.sendMessage("♻️ Reloading...");

// ✅ You can add light actions here to warm up the bot
Bot.getProperty("all_users_list"); // dummy read
Libs.ResourcesLib.anotherUserRes("balance", admin_id).value(); // dummy balance read

// ✅ Confirm reload complete
Bot.sendMessage("✅ Bot reloaded and active.");
