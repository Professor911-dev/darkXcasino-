/*CMD
  command: /usercount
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

let adminID = 5075000706; // ✅ Your Telegram ID

if (user.telegramid != adminID) {
  return Bot.sendMessage("❌ You are not authorized to view user stats.");
}

let groupUsers = Bot.getProperty("groupUsers", []);
let totalUsers = groupUsers ? groupUsers.length : 0;

Bot.sendMessage(`👥 *Total Registered Users:* ${totalUsers}`, {
  parse_mode: "Markdown"
});
