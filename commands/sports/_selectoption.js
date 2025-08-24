/*CMD
  command: /selectoption
  help: 
  need_reply: false
  auto_retry_time: 
  folder: sports

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// CMD: /selectoption

let parts = params.split(" ");
if (parts.length < 2) return Bot.sendMessage("❗ Invalid usage.");

let quizId = parts[0];
let selectedOption = parts.slice(1).join(" ");

let amounts = [1, 2, 3, 5, 10, 20, 50];

// Create bet amount buttons (3 per row)
let buttons = amounts.map(amt => ({
  text: `$${amt}`,
  callback_data: `/placebet ${quizId} ${selectedOption} ${amt}`
}));

let keyboard = [];
while (buttons.length) keyboard.push(buttons.splice(0, 3));

// Add Back button in separate row
keyboard.push([
  {
    text: "🔙 Back",
    callback_data: `/viewquiz ${quizId}`
  }
]);

let messageText = `📝 *Selected Answer:* ${selectedOption}\n💰 *Choose Bet Amount:*`;

if (request && request.message) {
  Api.editMessageText({
    chat_id: chat.chatid,
    message_id: request.message.message_id,
    text: messageText,
    parse_mode: "Markdown",
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: keyboard
    }
  });
} else {
  Api.sendMessage({
    chat_id: chat.chatid,
    text: messageText,
    parse_mode: "Markdown",
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: keyboard
    }
  });
}
