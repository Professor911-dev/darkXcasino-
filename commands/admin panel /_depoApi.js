/*CMD
  command: /depoApi
  help: 
  need_reply: true
  auto_retry_time: 
  folder: admin panel 

  <<ANSWER
*Send me your deposit (marchant api key) from oxapay*

_Meechant key and Payout key is different_
  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (!message) {
  return Bot.runCommand("/depoApi")
}

Bot.setProp("depoApi", message)
Api.sendMessage({
  text: "*Deposit api set-up successfully*\n\n"+message,
  message_effect_id: "5104841245755180586"
 })
