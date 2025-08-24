/*CMD
  command: /payoutKey
  help: 
  need_reply: true
  auto_retry_time: 
  folder: admin panel 
  answer: *Send me your marchant api key from oxapay*

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (!message) {
  return Bot.runCommand("/payoutKey")
}

Bot.setProp("payoutKey", message)
Api.sendMessage({
  text: "*Payout api set-up successfully*\n\n"+message,
  parse_mode: "markdown",
  message_effect_id: "5104841245755180586"
 })
