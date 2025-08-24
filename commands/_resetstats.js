/*CMD
  command: /resetstats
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

let groupUsers = Bot.getProperty("groupUsers", []);
if (!groupUsers || groupUsers.length === 0) {
  return Bot.sendMessage("❌ No users found.");
}

for (let i = 0; i < groupUsers.length; i++) {
  let uid = groupUsers[i];
  if (uid == adminID) continue;

  Libs.ResourcesLib.anotherUserRes("gamePlayed", uid).set(0);
  Libs.ResourcesLib.anotherUserRes("gameWin", uid).set(0);
  Libs.ResourcesLib.anotherUserRes("totalWagered", uid).set(0);
  Libs.ResourcesLib.anotherUserRes("totalWon", uid).set(0);
}

Bot.sendMessage("✅ All user stats have been reset (admin excluded).");
