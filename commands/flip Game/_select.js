/*CMD
  command: /select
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

var gameId = params.split(" ")[0]; // Extract gameId from params
var selectedSide = params.split(" ")[1]; // Extract the selected side (head/tail)
var gameData = Bot.getProp("flip" + gameId);
var userBalance = Libs.ResourcesLib.userRes("balance")

if (!gameData) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Game not found or expired.",
    show_alert: true
  });
  return;
}

if (userBalance.value() < gameData.amount) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ This Game is Not For Low Bank Balancer",
    show_alert: true
  });
  return;
}

// Check if the user is the creator or opponent
if (!gameData.creatorSide && user.telegramid !== gameData.creatorId) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ The creator must select a side first.",
    show_alert: true
  });
  return;
}

if (gameData.creatorSide && user.telegramid === gameData.creatorId) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ You have already selected your side.",
    show_alert: true
  });
  return;
}

// Update gameData with selected side
if (!gameData.creatorSide) {
  gameData.creatorSide = selectedSide;
  Bot.setProp({
    name: "flip" + gameId,
    value: gameData,
    type: "json"
  });

  Api.editMessageText({
    message_id: request.message.message_id,
    text: `<b>Game Created by:</b> <a href="tg://user?id=${gameData.creatorId}">${gameData.creatorName}</a>\n` +
          `<b>Amount:</b> ${gameData.amount}\n` +
          `<b>Creator Side:</b> ${selectedSide}\n\n` +
          `Waiting for another player to select the other side.`,
    parse_mode: "html",
    reply_markup: {
      inline_keyboard: [
        // Remove the selected side button and keep the other
        selectedSide === "head" 
          ? [{ text: "Tail (Devil)", callback_data: `/select ${gameId} tail` }] 
          : [{ text: "Head (Dragon)", callback_data: `/select ${gameId} head` }],
        [{ text: "🤖 Play with Bot", callback_data: `/flip_botPlay ${gameId}` }],
        [{ text: "❌ Cancel", callback_data: `/cancelFlip ${gameId}` }]
      ]
    }
  });

  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: `✅ You selected '${selectedSide}'. Waiting for another player or play with the bot.`,
    show_alert: true
  });

  return;
}

// Update gameData with opponent data and side
if (gameData.creatorSide && !gameData.opponentId) {
  if (selectedSide === gameData.creatorSide) {
    Api.answerCallbackQuery({
      callback_query_id: request.id,
      text: "❌ This side is already selected. Choose the other side.",
      show_alert: true
    });
    return;
  }

  gameData.opponentId = user.telegramid;
  gameData.opponentName = user.first_name;
  gameData.opponentSide = selectedSide;

  Bot.setProp({
    name: "flip" + gameId,
    value: gameData,
    type: "json"
  });

  Api.editMessageText({
    message_id: request.message.message_id,
    text: `<b>Game Created by:</b> <a href="tg://user?id=${gameData.creatorId}">${gameData.creatorName}</a>\n` +
          `<b>Amount:</b> ${gameData.amount}\n` +
          `<b>Creator Side:</b> ${gameData.creatorSide}\n` +
          `<b>Opponent:</b> <a href="tg://user?id=${gameData.opponentId}">${gameData.opponentName}</a>\n` +
          `<b>Opponent Side:</b> ${gameData.opponentSide}\n\n` +
          `Ready to flip!`,
    parse_mode: "html",
    reply_markup: {
      inline_keyboard: [
        [{ text: `Flip and Play with ${gameData.opponentName}`, callback_data: `/flipgame ${gameId}` }],
        [{ text: "Cancel", callback_data: `/cancelFlip ${gameId}` }]
      ]
    }
  });

  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: `✅ You selected '${selectedSide}'. Game is ready to flip!`,
    show_alert: true
  });

  return;
}

// If all conditions are met, do nothing
Api.answerCallbackQuery({
  callback_query_id: request.id,
  text: "❌ Invalid action.",
  show_alert: true
});
