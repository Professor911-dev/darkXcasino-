/*CMD
  command: hl_bot_
  help: 
  need_reply: false
  auto_retry_time: 
  folder: New Game

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let gameId = data.split("_")[2];
let game = Bot.getProperty("hl_game_" + gameId);

if (!game || game.type !== "open") return Bot.answerCallbackQuery("Match available nahi hai.");
if (user.telegramid !== game.starter_id) return Bot.answerCallbackQuery("Sirf creator hi bot se khel sakta hai.");

game.type = "bot";
Bot.setProperty("hl_game_" + gameId, game, "json");

let userCard = Math.floor(Math.random() * 13) + 2;
let botCard = Math.floor(Math.random() * 13) + 2;

let msg = `🃏 *You vs Bot*\n\n` +
`@${user.username} drew: *${userCard}*\n` +
`Bot drew: *${botCard}*\n\n`;

if (userCard > botCard) {
  msg += `🏆 Aap jeet gaye! +$${(game.bet * 1.8).toFixed(2)}`;
  Libs.ResourcesLib.userRes("balance").add(game.bet * 1.8);
} else if (botCard > userCard) {
  msg += "🤖 Bot jeet gaya! Better luck next time.";
} else {
  msg += "⚖️ Draw! Bet wapas mil gaya.";
  Libs.ResourcesLib.userRes("balance").add(game.bet);
}

Bot.editMessage(msg, message.message_id);
