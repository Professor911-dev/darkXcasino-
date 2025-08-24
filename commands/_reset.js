/*CMD
  command: /reset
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

/* CMD: /resetall */
let adminIds = [5075000706, 6968869222]; // ✅ Multiple admins

if (!adminIds.includes(user.telegramid)) {
  return Bot.sendMessage("❌ Only admins can use this command.");
}

let groupUsers = Bot.getProperty("groupUsers", []);
if (!groupUsers || groupUsers.length === 0) {
  return Bot.sendMessage("❌ No users found in the list.");
}

for (let i = 0; i < groupUsers.length; i++) {
  let uid = groupUsers[i];

  // --- Reset Balance ---
  Libs.ResourcesLib.anotherUserRes("balance", uid).set(0);

  // --- Reset Stats ---
  Libs.ResourcesLib.anotherUserRes("gamePlayed", uid).set(0);
  Libs.ResourcesLib.anotherUserRes("gameWin", uid).set(0);
  Libs.ResourcesLib.anotherUserRes("totalWagered", uid).set(0);
  Libs.ResourcesLib.anotherUserRes("totalWon", uid).set(0);

  // --- Reset Game History ---
  Bot.setProperty("game_history_" + uid, [], "json");

  // --- Reset Monthly Bonus Claim ---
  Bot.setProperty("lastMonthlyClaim_" + uid, null, "string");

  // --- Reset Rakeback ---
  Libs.ResourcesLib.anotherUserRes("rakeback_" + uid, uid).set(0);
  Bot.setProperty("rakeback_time_" + uid, 0, "integer");
}

Bot.sendMessage("✅ All user data (including admins) has been reset successfully!");
