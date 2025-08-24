/*CMD
  command: /flipgame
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

if (!params) { return }

var head_stickerLink = "https://t.me/gumlings/9299";
var tail_stickerLink = "https://t.me/gumlings/9300";

var gameId = params;
var gameData = Bot.getProp("flip" + gameId);

if (!gameData) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Game not found or expired.",
    show_alert: true
  });
  return;
}

// Check if both users are available
if (!gameData.creatorId || !gameData.opponentId) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Game is not ready yet.",
    show_alert: true
  });
  return;
}

// Resources
var creatorBalance = Libs.ResourcesLib.anotherUserRes("balance", gameData.creatorId);
var opponentBalance = Libs.ResourcesLib.anotherUserRes("balance", gameData.opponentId);
var houseBalance = Libs.ResourcesLib.anotherChatRes("house_balance", "global");

var amount = parseFloat(gameData.amount);
var platformFee = amount * 0.1;
var reward = (amount * 2) - platformFee;

// Flip
var result = Math.random() < 0.5 ? "head" : "tail";

// Determine winner
var winnerId, loserId, winnerName, loserName;
if (result === gameData.creatorSide) {
  winnerId = gameData.creatorId;
  winnerName = `<a href="tg://user?id=${gameData.creatorId}">${gameData.creatorName}</a>`;
  loserId = gameData.opponentId;
  loserName = `<a href="tg://user?id=${gameData.opponentId}">${gameData.opponentName}</a>`;
} else {
  winnerId = gameData.opponentId;
  winnerName = `<a href="tg://user?id=${gameData.opponentId}">${gameData.opponentName}</a>`;
  loserId = gameData.creatorId;
  loserName = `<a href="tg://user?id=${gameData.creatorId}">${gameData.creatorName}</a>`;
}

// Update balances
var winnerBalance = Libs.ResourcesLib.anotherUserRes("balance", winnerId);
var loserBalance = Libs.ResourcesLib.anotherUserRes("balance", loserId);

loserBalance.remove(amount);
winnerBalance.add(reward);
houseBalance.add(platformFee);

// Show sticker first
Api.sendSticker({
  chat_id: request.message.chat.id,
  sticker: result === "head" ? head_stickerLink : tail_stickerLink,
  reply_to_message_id: request.message?.message_id
});

// Then result message
Api.sendMessage({
  message_id: request.message.message_id,
  text: `<b>Game Result:</b>\n\n` +
        `Winner: ${winnerName}\n` +
        `Loser: ${loserName}\n\n` +
        `<b>Flip Result:</b> ${result}\n` +
        `<b>Reward:</b> ${reward.toFixed(2)} (10% fee cut to house)`,
  parse_mode: "html"
});

// Cleanup
Bot.setProp("flip" + gameId, null);
