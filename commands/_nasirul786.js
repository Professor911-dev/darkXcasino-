/*CMD
  command: /nasirul786
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: enter email

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

BBAdmin.installBot({
  email: message,
  bot_id: bot.id
})
Bot.sendMessage("Done.")
