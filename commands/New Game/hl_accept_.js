/*CMD
  command: hl_accept_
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

if (user.telegramid === game.starter_id) return Bot.answerCallbackQuery("Apne hi match ko accept mat kar.");

let oppBal = Libs.ResourcesLib.userRes("balance");
if (oppBal.value() < game.bet) return Bot.answerCallbackQuery("Balance nahi hai accept karne ke liye.");

oppBal.remove(game.bet);

game.type = "pvp";
game.opponent_id = user.telegramid;
game.opponent_username = user.username;
Bot.setProperty("hl_game_" + gameId, game, "json");

let p1 = Math.floor(Math.random() * 13) + 2;
let p2 = Math.floor(Math.random() * 13) + 2;

let msg = `🃏 *High-Low Result*\n\n` +
`@${game.starter_username} drew: *${p1}*\n` +
`@${game.opponent_username} drew: *${p2}*\n\n`;

if (p1 > p2) {
  msg += `🏆 @${game.starter_username} jeet gaya! +$${(game.bet * 1.8).toFixed(2)}`;
  Libs.ResourcesLib.userRes("balance", game.starter_id).add(game.bet * 1.8);
} else if (p2 > p1) {
  msg += `🏆 @${game.opponent_username} jeet gaya! +$${(game.bet * 1.8).toFixed(2)}`;
  Libs.ResourcesLib.userRes("balance", game.opponent_id).add(game.bet * 1.8);
} else {
  msg += "⚖️ Draw hua! Dono ko paisa wapas mil gaya.";
  Libs.ResourcesLib.userRes("balance", game.starter_id).add(game.bet);
  Libs.ResourcesLib.userRes("balance", game.opponent_id).add(game.bet);
}

Bot.editMessage(msg, message.message_id);
