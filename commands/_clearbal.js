/*CMD
  command: /clearbal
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

let adminIDs = [5075000706, 6968869222]; // Apne admin IDs

if (!adminIDs.includes(user.telegramid)) {
  Bot.sendMessage("🚫 Access denied.");
  return;
}

if (!request.reply_to_message) {
  Bot.sendMessage(
    "❌ Please reply to a user's message.\nUsage:\n`/clearbal <amount>`\n`/clearbal all`",
    { parse_mode: "Markdown" }
  );
  return;
}

let targetID = request.reply_to_message.from.id;
let targetBal = Libs.ResourcesLib.anotherUserRes("balance", targetID);

if (params && params.toLowerCase() === "all") {
  targetBal.set(0);
  Bot.sendMessage(`✅ Balance for @${request.reply_to_message.from.username || targetID} cleared to ₹0.00`);
} else {
  let newAmount = parseFloat(params) || 0;
  targetBal.set(newAmount);
  Bot.sendMessage(`✅ Balance for @${request.reply_to_message.from.username || targetID} set to ₹${newAmount.toFixed(2)}`);
}
