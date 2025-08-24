/*CMD
  command: /setpin
  help: 
  need_reply: false
  auto_retry_time: 
  folder: vault

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

Bot.sendMessage("🔐 Enter a 4-digit PIN to secure your vault:");
User.setProperty("pin_setup", true, "boolean");
Bot.runCommand("vault_pin_setup_handler");
