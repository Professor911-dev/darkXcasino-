/*CMD
  command: /autoUsdtUpdateHandler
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

// 📌 /autoUsdtUpdateHandler
let data = JSON.parse(content);
let rate = data.tether.inr;
Bot.setProperty("usdt_rate", rate, "float");
