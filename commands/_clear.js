/*CMD
  command: /clear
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

User.setProp("currentMatch", null)
Bot.setProp(user.telegramid, null)
User.setProp("matchWithBot", null)
User.setProp("depoAddress", null)
