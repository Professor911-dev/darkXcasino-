/*CMD
  command: /vault_deposit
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

User.setProperty("vault_mode", "deposit", "string");

Bot.sendMessage("📥 Enter amount to deposit into vault:");
Bot.runCommand("vault_input_handler");
