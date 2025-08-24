/*CMD
  command: /cancelFlip
  help: 
  need_reply: false
  auto_retry_time: 
  folder: flip Game

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var gameId = params; // Extracted game ID from the command or callback data
var gameData = Bot.getProp("flip" + gameId);

if (!gameData) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Game not found or already canceled.",
    show_alert: true
  });
  return;
}

// Ensure only the creator can cancel the game
if (user.telegramid !== gameData.creatorId) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Only the game creator can cancel this game.",
    show_alert: true
  });
  return;
}

// Cancel the game
Bot.setProp("flip" + gameId, null);

// Notify the creator and edit the message
Api.editMessageText({
  message_id: request.message.message_id,
  text: `❌ The game has been canceled by <a href="tg://user?id=${gameData.creatorId}">${gameData.creatorName}</a>.`,
  parse_mode: "html"
});

Api.answerCallbackQuery({
  callback_query_id: request.id,
  text: "✅ Game successfully canceled.",
  show_alert: true
});
