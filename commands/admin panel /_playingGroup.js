/*CMD
  command: /playingGroup
  help: 
  need_reply: true
  auto_retry_time: 
  folder: admin panel 
  answer: *Please send me the group link where users can ay with other user's*

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var admins = [6968869222];
if (!admins.includes(user.telegramid)) {
  return Bot.sendMessage("Access Denied.");
}

if (!message) {
  return Bot.runCommand("/playingGroup")
}

Bot.setProp("playingGroup", message)
Api.sendMessage({
  text: "*Playing group set-up successfully*\n\n"+message,
  parse_mode: "markdown",
  message_effect_id: "5104841245755180586"
 })
