/*CMD
  command: /tip
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: /tip@gumlingsbot
  group: 
CMD*/

var helpText = "💸 To tip, reply to a user's message with an amount.\n\nExamples:\n/tip 65\n/tip half\n/tip all";

// ✅ Validate reply
var reply = request.reply_to_message;
if (!reply) {
  return Api.sendMessage({
    chat_id: request.chat.id,
    text: helpText,
    reply_to_message_id: request.message_id
  });
}

var uid = reply.from.id;
var uName = reply.from.first_name;
var is_bot = reply.from.is_bot;
var is_chat = reply.sender_chat;

// ✅ Get tip amount
var text = request.text || "";
var param = text.split(" ").slice(1).join(" ").trim();
if (!param) {
  return Api.sendMessage({
    chat_id: request.chat.id,
    text: helpText,
    reply_to_message_id: request.message_id
  });
}

var balance = Libs.ResourcesLib.userRes("balance");
let amount;

if (param.toLowerCase() === "half") {
  amount = balance.value() / 2;
} else if (param.toLowerCase() === "all") {
  amount = balance.value();
} else {
  amount = parseFloat(param);
}

if (isNaN(amount) || amount <= 0) {
  return Api.sendMessage({
    chat_id: request.chat.id,
    text: "❌ Invalid input. Use: /tip <amount>",
    reply_to_message_id: request.message_id
  });
}

if (balance.value() < amount) {
  return Api.sendMessage({
    chat_id: request.chat.id,
    text: `❌ Insufficient balance.\n💰 Your Balance: ₹${balance.value().toFixed(2)}`,
    reply_to_message_id: request.message_id
  });
}

if (amount < 1) {
  return Api.sendMessage({
    chat_id: request.chat.id,
    text: "❌ Minimum tip amount is ₹1.",
    reply_to_message_id: request.message_id
  });
}

// ✅ Wager checks (both sender & receiver must wager ₹500+)
var senderWager = Libs.ResourcesLib.userRes("totalWagered");
var receiverWager = Libs.ResourcesLib.userRes("totalWagered", uid);

let wagerAmount = 500;

if (senderWager.value() < wagerAmount) {
  return Api.sendMessage({
    chat_id: request.chat.id,
    text: "❌ You need to wager at least <b>₹" + wagerAmount + "</b> to tip.\n<b>Your Wagered:</b> ₹" + senderWager.value().toFixed(2),
    parse_mode: "html",
    reply_to_message_id: request.message_id
  });
}

if (receiverWager.value() < wagerAmount) {
  return Api.sendMessage({
    chat_id: request.chat.id,
    text: "❌ This user needs to wager at least ₹" + wagerAmount + " to receive tips!\n\n<b>User Wagered:</b> ₹" + receiverWager.value().toFixed(2),
    parse_mode: "html",
    reply_to_message_id: request.message_id
  });
}

// ✅ Bot/Group/Channel check
if (is_bot) {
  return Api.sendMessage({
    chat_id: request.chat.id,
    text: "❌ You can't tip a bot.",
    reply_to_message_id: request.message_id
  });
}

if (is_chat) {
  return Api.sendMessage({
    chat_id: request.chat.id,
    text: "❌ You can't tip a group or channel.",
    reply_to_message_id: request.message_id
  });
}

// ✅ Escape name
function escapeHTML(text) {
  if (!text) return "";
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
var safeName = escapeHTML(uName);

// ✅ Store tip info
let key = "tip_confirm_" + user.telegramid;
Bot.setProperty(key, {
  uid,
  uName,
  amount,
  reply_id: reply.message_id,
  from_id: user.telegramid,
  from_name: user.first_name
}, "json");

// ✅ Confirmation message
Api.sendMessage({
  chat_id: request.chat.id,
  text: `⚠️ Are you sure you want to tip <b>₹${amount.toFixed(2)}</b> to <a href="tg://user?id=${uid}">${safeName}</a>?`,
  parse_mode: "html",
  reply_to_message_id: request.message_id,
  reply_markup: {
    inline_keyboard: [
      [
        { text: "✅ Confirm", callback_data: "confirm_tip" },
        { text: "❌ Cancel", callback_data: "cancel_tip" }
      ]
    ]
  }
});
