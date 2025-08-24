/*CMD
  command: /playball2
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Football

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var data = User.getProp("matchWithBot");
if (!data) {
  Bot.sendMessage("❌ No football match found. Please start a new game.");
  return;
}

var lastBotRoll = options.result.dice.value;
data.lastBotRoll = lastBotRoll;
User.setProp("matchWithBot", data);

// ✅ User tag + message
var userTag = `<b><a href="tg://user?id=${user.telegramid}">${user.first_name}</a></b>`;
Api.sendMessage({
  text: `${userTag}, your turn ⚽`,
  parse_mode: "html"
});

// Now wait for user to roll football dice
Bot.runCommand("/playball3");
