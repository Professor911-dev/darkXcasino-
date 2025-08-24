/*CMD
  command: /resetbonus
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

let adminId = "5075000706"; // ✅ Replace with your Telegram ID

if (user.telegramid.toString() !== adminId) {
  return Bot.sendMessage("❌ You are not authorized to use this command.");
}

let allUsers = Bot.getProperty("allUserIDs");
if (!allUsers || allUsers.length === 0) {
  return Bot.sendMessage("😕 No users found to reset bonus.");
}

let count = 0;

for (let i = 0; i < allUsers.length; i++) {
  let uid = allUsers[i];

  // Set user-specific properties using Libs.ResourcesLib
  let userRes = Libs.ResourcesLib.anotherUserRes("dummy", uid); // dummy resource to get context

  User.setPropertyByAnotherUser(uid, "weekly_bonus_claimed", false, "boolean");
  User.setPropertyByAnotherUser(uid, "monthly_bonus_claimed", false, "boolean");

  count++;
}

Bot.sendMessage(`✅ Bonus reset for ${count} users.`);
