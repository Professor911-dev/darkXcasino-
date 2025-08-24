/*CMD
  command: /stats
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: /stats@ind_dice_gamblebot
  group: 
CMD*/

// Fetch user stats
var gamesPlayed = Libs.ResourcesLib.userRes("gamePlayed");
var gameWin = Libs.ResourcesLib.userRes("gameWin");
var totalWagered = Libs.ResourcesLib.userRes("totalWagered");
var totalWon = Libs.ResourcesLib.userRes("totalWon");

var winPercentage = (gamesPlayed.value() > 0)
  ? ((gameWin.value() / gamesPlayed.value()) * 100).toFixed(2)
  : "0.00";

// Build the stats message
var messageText = '📊 Stats of <a href="tg://user?id=' + user.telegramid + '">' + user.first_name + '</a>\n\n' +
                  '<b>Games Played:</b> ' + gamesPlayed.value() + '\n' +
                  '<b>Wins:</b> ' + gameWin.value() + ' <b>(' + winPercentage + '%)</b>\n' +
                  '<b>Total Wagered:</b> ₹' + totalWagered.value().toFixed(2) + '\n' +
                  '<b>Total Won:</b> ₹' + totalWon.value().toFixed(2);

// Inline keyboard with history button
var keyboard = [
  [{ text: "📜 View Game History", callback_data: "/matches" }]
];

// Send or Edit message
if (request && request.message) {
  Api.editMessageText({
    chat_id: chat.chatid,
    message_id: request.message.message_id,
    text: messageText,
    disable_web_page_preview: true,
    parse_mode: "HTML",
    reply_markup: { inline_keyboard: keyboard }
  });
} else {
  Api.sendMessage({
    chat_id: chat.chatid,
    text: messageText,
    disable_web_page_preview: true,
    parse_mode: "HTML",
    reply_to_message_id: request ? request.message_id : undefined,
    reply_markup: { inline_keyboard: keyboard }
  });
}
