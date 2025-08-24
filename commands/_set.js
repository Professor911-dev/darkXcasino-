/*CMD
  command: /set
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

if (!params) {
  Bot.sendMessage("❌ Use: /set 85 (where 85 = 1 USDT in INR)");
  return;
}

var rate = parseFloat(params);
if (isNaN(rate)) {
  Bot.sendMessage("❌ Invalid number. Example: /set 85");
  return;
}

Bot.setProperty("inr_rate", rate, "float");
Bot.sendMessage(`✅ Rate updated: 1 USDT = ${rate} INR`);
