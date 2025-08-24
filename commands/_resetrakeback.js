/*CMD
  command: /resetrakeback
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

let adminList = [5075000706]; // Admins only

if (!adminList.includes(user.telegramid)) {
  return Api.sendMessage({
    text: "❌ You are not authorized to use this command.",
    parse_mode: "Markdown"
  });
}

let rawParams = (typeof params !== 'undefined' && params) ? params.trim() : "";
if (!rawParams || isNaN(rawParams)) {
  return Api.sendMessage({
    text: "❌ Please provide a valid user ID.\n\nUsage:\n/resetrakeback <userid>",
    parse_mode: "Markdown"
  });
}

let targetUserId = rawParams;
let rakebackKey = "rakeback_" + targetUserId;
let lastClaimTimeKey = "rakeback_time_" + targetUserId;

// Reset rakeback amount using ResourcesLib
let rakebackRes = Libs.ResourcesLib.anotherUserRes(rakebackKey, targetUserId);
rakebackRes.set(0);

// Reset the last claim time
Bot.setProperty(lastClaimTimeKey, 0, "float");

Api.sendMessage({
  text: `✅ Rakeback for user ID ${targetUserId} has been reset.`,
  parse_mode: "Markdown"
});
