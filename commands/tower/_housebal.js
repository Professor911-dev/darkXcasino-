/*CMD
  command: /housebal
  help: 
  need_reply: false
  auto_retry_time: 
  folder: tower

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// Command: /housebal

let houseBalance = Libs.ResourcesLib.anotherChatRes("house_balance", "global").value();
let formatted = "₹" + houseBalance.toFixed(2);

let isGroup = chat.chat_type == "group" || chat.chat_type == "supergroup";

let msg = {
  text: `🏦 House Balance: *${formatted}*`,
  parse_mode: "Markdown"
};

if (isGroup) {
  msg.reply_to_message_id = request.message_id;
}

Api.sendMessage(msg);
