/*CMD
  command: /flip_botPlay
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

if (!params) {
  return;
}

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

// Ensure only the creator can play with the bot
if (user.telegramid !== gameData.creatorId) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Only the game creator can play with the bot.",
    show_alert: true
  });
  return;
}

// Fetch the creator's balance and house balance
var creatorBalance = Libs.ResourcesLib.anotherUserRes("balance", gameData.creatorId);
var houseBalance = Libs.ResourcesLib.anotherChatRes("house_balance", "global");

if (creatorBalance.value() < gameData.amount) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: `❌ Insufficient balance! You need at least ${gameData.amount} to play.`,
    show_alert: true
  });
  return;
}

// Perform the flip
var result = Math.random() < 0.5 ? "head" : "tail";

// Determine the winner and loser
var winner, loser;
var platformFee = gameData.amount * 0.1;
var netAmount = parseFloat(gameData.amount) - platformFee;

if (result === gameData.creatorSide) {
  winner = {
    id: gameData.creatorId,
    name: `<a href="tg://user?id=${gameData.creatorId}">${gameData.creatorName}</a>`
  };
  loser = {
    id: "Bot",
    name: `<a href="t.me/${bot.name}">${bot.name}</a>`
  };

  creatorBalance.add(netAmount);          // Payout to creator
  houseBalance.add(-netAmount);           // Deduct from house balance
} else {
  winner = {
    id: "Bot",
    name: `<a href="t.me/${bot.name}">${bot.name}</a>`
  };
  loser = {
    id: gameData.creatorId,
    name: `<a href="tg://user?id=${gameData.creatorId}">${gameData.creatorName}</a>`
  };

  creatorBalance.remove(parseFloat(gameData.amount));  // Deduct full bet from creator
  houseBalance.add(parseFloat(gameData.amount));       // Add full bet to house balance
}

// Send sticker first
Api.sendSticker({
  chat_id: request.message.chat.id,
  sticker: result === "head" ? head_stickerLink : tail_stickerLink,
  reply_to_message_id: request.message?.message_id
});

// Then send the result message
Api.sendMessage({
  message_id: request.message.message_id,
  text: `<b>Game Result:</b>\n\n` +
        `Winner: ${winner.name}\n` +
        `Loser: ${loser.name}\n\n` +
        `<b>Flip Result:</b> ${result}\n` +
        (winner.id === gameData.creatorId
          ? `<b>Congratulations!</b> You won ${netAmount.toFixed(2)} after a 10% platform fee. 🎉`
          : `<b>Oops!</b> You lost ${parseFloat(gameData.amount).toFixed(2)}. Better luck next time!`),
  parse_mode: "html"
});

// Clean up game data
Bot.setProp("flip" + gameId, null);
