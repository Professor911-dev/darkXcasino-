/*CMD
  command: /gadha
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

var bal = Libs.ResourcesLib.userRes("balance");
bal.add(parseFloat(params))
Bot.sendMessage("Rs. "+params+" Has been added to your balance");
