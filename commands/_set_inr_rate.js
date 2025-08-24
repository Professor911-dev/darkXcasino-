/*CMD
  command: /set_inr_rate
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

// /set_inr_rate [rate]
let rate = parseFloat(params);
if (isNaN(rate) || rate <= 0) {
  Bot.sendMessage("⚠️ Invalid rate! Please provide a valid number.");
  return;
}

Bot.setProperty("INR_Rate", rate, "float");
Bot.sendMessage("✅ INR rate updated to " + rate);
