/*CMD
  command: /setLtcRate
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

var json = JSON.parse(content);

if (!json || !json.litecoin || !json.litecoin.usd) {
  Bot.sendMessage("❌ Could not fetch LTC rate. Structure missing.");
  return;
}

var ltcRate = parseFloat(json.litecoin.usd);

Bot.setProperty("ltc_rate", ltcRate, "float");
Bot.sendMessage("✅ LTC rate updated: $" + ltcRate.toFixed(2) + " per LTC");
