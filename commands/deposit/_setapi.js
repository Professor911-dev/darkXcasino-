/*CMD
  command: /setapi
  help: 
  need_reply: false
  auto_retry_time: 
  folder: deposit

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// CMD: /setapikey

let key = params;
if (!key) {
  return Bot.sendMessage("❌ Usage: /setapikey <your_api_key>");
}

Bot.setProperty("oxapay_api_key", key, "string");
Bot.sendMessage("✅ API Key saved successfully.");
