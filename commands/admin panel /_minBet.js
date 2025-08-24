/*CMD
  command: /minBet
  help: 
  need_reply: true
  auto_retry_time: 
  folder: admin panel 
  answer: *Send me the minimum betting amount*

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var admins = [6968869222];
if (!admins.includes(user.telegramid)) {
  return Bot.sendMessage("Access Denied.");
}

if (!message || isNaN(message) || Number(message) <= 0) {
  Bot.sendMessage("Please provide a valid minimum betting amount greater than 0.");
  Bot.runCommand("/minBet")
  return;
}

Bot.setProp("minBet", message);
Api.sendMessage({
  text: `*Minimum betting amount set successfully!*\n\nMinimum Bet: ${message}`,
  parse_mode: "markdown",
  message_effect_id: "5104841245755180586"
});
