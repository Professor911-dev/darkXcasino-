/*CMD
  command: confirm_tip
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

let key = "tip_confirm_" + user.telegramid;
let data = Bot.getProperty(key);

if (!data) {
  return Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ No tip request found.",
    show_alert: true
  });
}

if (user.telegramid !== data.from_id) {
  return Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ This tip is not for you.",
    show_alert: true
  });
}

let { uid, uName, amount, reply_id, from_name } = data;
let senderBal = Libs.ResourcesLib.userRes("balance");
let receiverBal = Libs.ResourcesLib.anotherUserRes("balance", uid);
let houseBalance = Libs.ResourcesLib.anotherChatRes("house_balance", "global");

if (senderBal.value() < amount) {
  return Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Insufficient balance.",
    show_alert: true
  });
}

// Escape HTML
function escapeHTML(text) {
  if (!text) return "";
  return text.replace(/&/g, "&amp;")
             .replace(/</g, "&lt;")
             .replace(/>/g, "&gt;");
}

let safeUName = escapeHTML(uName);
let safeFromName = escapeHTML(from_name);

// Transfer funds
senderBal.add(-amount);
receiverBal.add(amount);
houseBalance.add(amount); // ✅ sirf volume tracking ke liye

// Notify receiver in DM
Api.sendMessage({
  chat_id: uid,
  text: `🎁 You have received <b>₹${amount.toFixed(2)}</b> from <a href="tg://user?id=${user.telegramid}">${safeFromName}</a>`,
  parse_mode: "html"
});

// Notify sender in DM
Api.sendMessage({
  chat_id: user.telegramid,
  text: `✅ You have tipped <b>₹${amount.toFixed(2)}</b> to <a href="tg://user?id=${uid}">${safeUName}</a>.`,
  parse_mode: "html"
});

// Clear pending tip
Bot.setProperty(key, null);

// Confirm in public chat
Api.editMessageText({
  chat_id: request.message.chat.id,
  message_id: request.message.message_id,
  text: `✅ <a href="tg://user?id=${user.telegramid}">${safeFromName}</a> tipped <b>₹${amount.toFixed(2)}</b> to <a href="tg://user?id=${uid}">${safeUName}</a>`,
  parse_mode: "html",
  reply_to_message_id: reply_id
});
