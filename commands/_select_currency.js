/*CMD
  command: /select_currency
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

// /select_currency

var buttons = [
  [
    { text: "💵 USDT", callback_data: "/set_currency USDT" },
    { text: "🇮🇳 INR", callback_data: "/set_currency INR" }
  ],
  [
    { text: "⬅️ Back", callback_data: "/go_back" }
  ]
];

var messageText = "*Select your preferred currency:*";

if (request.message && request.message.message_id) {
  Api.editMessageText({
    chat_id: request.message.chat.id,
    message_id: request.message.message_id,
    text: messageText,
    parse_mode: "Markdown",
    reply_markup: {
      inline_keyboard: buttons
    }
  });
} else {
  Api.sendMessage({
    text: messageText,
    parse_mode: "Markdown",
    reply_markup: {
      inline_keyboard: buttons
    }
  });
}
