/*CMD
  command: /play_with_bot3
  help: 
  need_reply: false
  auto_retry_time: 
  folder: bot play

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// /play_with_bot3

var data = User.getProp("matchWithBot");
if (!data) {
  Bot.sendMessage("❌ No match found. Please start a new game.");
  return;
}

var lastBotRoll = options.result.dice.value;
data.lastBotRoll = lastBotRoll;
User.setProp("matchWithBot", data);

// ✅ User tag + message
var userTag = `<b><a href="tg://user?id=${user.telegramid}">${user.first_name}</a></b>`;
Api.sendMessage({
  text: `${userTag}, your turn`,
  parse_mode: "html"
});

// Now wait for user to roll
Bot.runCommand("/play_with_bot4");
