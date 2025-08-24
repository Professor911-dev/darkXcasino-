/*CMD
  command: /crossy_right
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

// CMD: /crossy_right

let gameData = JSON.parse(Bot.getProperty("crossy_" + user.telegramid));
if (!gameData) {
  Bot.sendMessage("⚠️ No active game.");
  return;
}

if (gameData.position < gameData.columns - 1) {
  gameData.position += 1;
}
gameData.row += 1;

Bot.setProperty("crossy_" + user.telegramid, JSON.stringify(gameData), "json");
processCrossyGame(gameData);
