/*CMD
  command: /resetbal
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

let adminID = 6968869222; // ✅ Your ID

if (user.telegramid != adminID) {
  return Bot.sendMessage("❌ You're not authorized to use this command.");
}

let groupUsers = Bot.getProperty("groupUsers", []);

if (!groupUsers || groupUsers.length === 0) {
  return Bot.sendMessage("❌ No users found in the list.");
}

for (let i = 0; i < groupUsers.length; i++) {
  let uid = groupUsers[i];
  if (uid == adminID) continue;

  let bal = Libs.ResourcesLib.anotherUserRes("balance", uid);
  bal.set(0); // Reset to zero silently
}

Bot.sendMessage("✅ All user balances (except admin) have been reset to $0 silently.");
