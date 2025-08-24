/*CMD
  command: bl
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

let msg_text = "🎳 *Play Bowling Game*\n\nIf you want to play bowling with your friend or the bot, use the /bowl command in our group.";

let buttons = [
  [
    { text: "✅ Play", url: "https://t.me/darkXcasino" },
    { text: "⬅️ Back", callback_data: "/emoji" }
  ]
];

if (request.message) {
  Api.editMessageText({
    message_id: request.message.message_id,
    text: msg_text,
    parse_mode: "Markdown",
    reply_markup: { inline_keyboard: buttons }
  });
} else {
  Api.sendMessage({
    text: msg_text,
    parse_mode: "Markdown",
    reply_markup: { inline_keyboard: buttons }
  });
}
