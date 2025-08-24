/*CMD
  command: /clearwager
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

// CMD: /clearwager user_id

if (!params) return Bot.sendMessage("❌ Usage: /clearwager USER_ID");

let targetId = parseInt(params);
if (isNaN(targetId)) return Bot.sendMessage("❌ Invalid user ID.");

let res = Libs.ResourcesLib.userRes("totalWagered", targetId);
res.set(0);

Bot.sendMessage("✅ Wager cleared for user ID: " + targetId);
