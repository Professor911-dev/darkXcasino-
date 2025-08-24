/*CMD
  command: /dicemaxbet
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Set maxbet

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// CMD: /dicemaxbetset <amount>
let admin_id = 6968869222; // 🔥 Apna Telegram ID yaha daal

if (user.telegramid !== admin_id) {
  return Api.sendMessage({
    chat_id: chat.chatid,
    text: "❌ You are not authorized to set max bet.",
    reply_to_message_id: request.message_id
  });
}

let args = params ? params.trim().split(" ") : [];

if (args.length < 1 || isNaN(parseFloat(args[0]))) {
  return Api.sendMessage({
    chat_id: chat.chatid,
    text: "⚙️ Usage: /dicemaxbetset <amount>",
    reply_to_message_id: request.message_id
  });
}

let newMaxBet = parseFloat(args[0]);

// Save max bet in bot properties
Bot.setProperty("dice_maxbet", newMaxBet, "float");

Api.sendMessage({
  chat_id: chat.chatid,
  text: `✅ Max bet for 🎲 Dice game set to *₹${newMaxBet.toFixed(2)}*`,
  parse_mode: "Markdown",
  reply_to_message_id: request.message_id
});
