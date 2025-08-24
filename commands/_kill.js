/*CMD
  command: /kill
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

if (user.telegramid !== adminID) {
  return Api.sendMessage({
    text: "⛔ Only the admin can use this command.",
    reply_to_message_id: request.message_id
  });
}

let text = message;
if (!text) {
  return Api.sendMessage({
    text: "❌ Usage:\n/killcode CODE\n\nExample:\n/killcode BONUS50",
    reply_to_message_id: request.message_id
  });
}

let parts = text.trim().split(" ");
if (parts.length < 2) {
  return Api.sendMessage({
    text: "❌ Usage:\n/killcode CODE\n\nExample:\n/killcode BONUS50",
    reply_to_message_id: request.message_id
  });
}

let code = parts[1].toUpperCase();
let promoKey = "promoCode_" + code;

let promoRaw = Bot.getProperty(promoKey);
if (!promoRaw) {
  return Api.sendMessage({
    text: "❌ Promo code <b>" + code + "</b> does not exist.",
    parse_mode: "html",
    reply_to_message_id: request.message_id
  });
}

// ❌ No refund, just delete
Bot.setProperty(promoKey, null, "string");

Api.sendMessage({
  text: `🗑️ Promo code <b>${code}</b> has been <b>killed</b> successfully.`,
  parse_mode: "html",
  reply_to_message_id: request.message_id
});
