/*CMD
  command: /resetmonthly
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

// /resetmonthly 123456789
if (user.telegramid != 5075000706) return;

let id = parseInt(params);

if (!id) return Bot.sendMessage("❌ Please provide user ID.");

Bot.run({
  command: "/internal_reset_monthly",
  user_id: id
});

Bot.sendMessage("✅ Monthly bonus reset for user ID: " + id);
