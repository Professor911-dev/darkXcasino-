/*CMD
  command: /setcode
  help: 
  need_reply: false
  auto_retry_time: 
  folder: bot play

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let text = message;
if (!text) {
  Api.sendMessage({
    text: "❌ Usage:\n/setcode CODE AMOUNT MIN_WAGER MAX_USERS\n\nExample:\n/setcode BONUS50 50 10 5",
    reply_to_message_id: request.message_id,
    parse_mode: "html"
  });
  return;
}

let parts = text.trim().split(" ");
if (parts.length < 5) {
  Api.sendMessage({
    text: "❌ Usage:\n/setcode CODE AMOUNT MIN_WAGER MAX_USERS\n\nExample:\n/setcode BONUS50 50 10 5",
    reply_to_message_id: request.message_id,
    parse_mode: "html"
  });
  return;
}

let code = parts[1].toUpperCase();
let reward = parseFloat(parts[2]);
let minWager = parseFloat(parts[3]);
let maxUsers = parseInt(parts[4]);

if (isNaN(reward) || isNaN(minWager) || isNaN(maxUsers) || reward <= 0 || minWager < 0 || maxUsers <= 0) {
  Api.sendMessage({
    text: "❌ Please enter valid numeric values for amount, min wager, and max users.",
    reply_to_message_id: request.message_id,
    parse_mode: "html"
  });
  return;
}

// ✅ Calculate total needed for promo: reward * maxUsers
let totalNeeded = reward * maxUsers;

// ✅ Get owner balance
let ownerRes = Libs.ResourcesLib.userRes("balance");
let ownerBalance = ownerRes.value();

// ✅ Check if owner has enough balance
if (ownerBalance < totalNeeded) {
  Api.sendMessage({
    text: `❌ Insufficient balance to create this promo.\n\nRequired: <b>${totalNeeded} USDT</b>\nYour Balance: <b>${ownerBalance} USDT</b>`,
    reply_to_message_id: request.message_id,
    parse_mode: "html"
  });
  return;
}

// ✅ Deduct from owner balance
ownerRes.remove(totalNeeded);

// Save promo code
let promoData = {
  reward: reward,
  minWager: minWager,
  maxUsers: maxUsers,
  claimedUsers: []
};

Bot.setProperty("promoCode_" + code, JSON.stringify(promoData), "string");

Api.sendMessage({
  text: `✅ Promo code <b>${code}</b> has been set!\n\n💸 Reward: <b>${reward} USDT</b>\n🎯 Min Wager: <b>${minWager} USDT</b>\n👥 Max Users: <b>${maxUsers}</b>\n\n💰 <b>${totalNeeded} USDT</b> has been deducted from your balance.`,
  reply_to_message_id: request.message_id,
  parse_mode: "html"
});
