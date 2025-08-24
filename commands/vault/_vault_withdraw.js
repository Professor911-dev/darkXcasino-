/*CMD
  command: /vault_withdraw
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

User.setProperty("vault_mode", "withdraw", "string");

Bot.sendMessage("📤 Enter amount to withdraw from vault:");
Bot.runCommand("vault_input_handler");
