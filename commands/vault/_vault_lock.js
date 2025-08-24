/*CMD
  command: /vault_lock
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

User.setProperty("vault_locked", true, "boolean");
Bot.sendMessage("🔒 Vault locked! Use /unlock to reopen.");
