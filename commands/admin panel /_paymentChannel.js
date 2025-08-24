/*CMD
  command: /paymentChannel
  help: 
  need_reply: true
  auto_retry_time: 
  folder: admin panel 

  <<ANSWER
*Send me the payment channel username, where all payment releted and winning notification will be send*

*format:* @username
  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var admins = [6968869222];
if (!admins.includes(user.telegramid)) {
  return Bot.sendMessage("Access Denied.");
}

if (!message || !message.startsWith("@") || message.length < 2) {
  Bot.sendMessage("Please provide a valid channel username starting with '@'.");
  Bot.runCommand("/paymentChannel")
  return;
}

Bot.setProp("alertChannel", message);
Api.sendMessage({
  text: `*Alert channel set-up successfully*\n\n${message}`,
  parse_mode: "markdown",
  message_effect_id: "5104841245755180586"
});
