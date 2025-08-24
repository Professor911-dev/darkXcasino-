/*CMD
  command: /sb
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

// CMD: /showbal

let adminID = [5075000706, 6968869222]; // dono admin IDs

if (!adminID.includes(user.telegramid)) {
  return Bot.sendMessage("*❌ You're not authorized.*", {
    reply_to_message_id: request.message_id
  });
}

if (!request.reply_to_message) {
  return Bot.sendMessage("❌ Reply to the user's message to check their balance.", {
    reply_to_message_id: request.message_id
  });
}

let targetUser = request.reply_to_message.from;
let name = targetUser.username ? "@" + targetUser.username : targetUser.first_name;

// Store the user ID for the button callback
Bot.setProperty("popup_bal_uid_" + user.telegramid, targetUser.id, "integer");

// Use correct reply ID
let replyId = request.message_id;

Api.sendMessage({
  chat_id: chat.chatid,
  reply_to_message_id: replyId,
  text: `🔍 Tap below to check *${name}*'s balance:`,
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: [
      [{ text: "💰 Show Balance", callback_data: "show_user_bal_popup" }]
    ]
  }
});
