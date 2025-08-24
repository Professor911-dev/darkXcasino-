/*CMD
  command: /games
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: /games@gumlingsbot
  group: 
CMD*/

let isGroup = chat.chat_type !== "private";

let keyboard = {
  inline_keyboard: [
    [
      { text: "🎲 Emoji Games", callback_data: "/emoji" },
      { text: "🎮 Original Games", callback_data: "/original" }
    ],
    [
      { text: "⬅️ Back", callback_data: "/home" }
    ]
  ]
};

let gameMenuText = "🎮 *Game Menu*\n\nChoose the game type you want to play:\n\n";

let messageOptions = {
  chat_id: chat.chatid,
  text: gameMenuText,
  parse_mode: "Markdown",
  reply_markup: keyboard
};

if (isGroup && request.message_id) {
  messageOptions.reply_to_message_id = request.message_id;
}

let message_id = request?.message?.message_id;

if (message_id) {
  try {
    Api.editMessageText({ ...messageOptions, message_id });
  } catch (e) {
    Api.sendMessage(messageOptions);
  }
} else {
  Api.sendMessage(messageOptions);
}
