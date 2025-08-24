/*CMD
  command: /unlock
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

let isLocked = User.getProperty("vault_locked");
if (!isLocked) {
  Bot.sendMessage("🔓 Vault is already unlocked.");
  return;
}

let pin = User.getProperty("vault_pin");
if (!pin) {
  Bot.sendMessage("❗ You haven't set a vault PIN yet. Use /setpin");
  return;
}

Bot.sendMessage("🔑 Enter your 4-digit vault PIN:");
User.setProperty("vault_check", true, "boolean");
Bot.runCommand("vault_pin_check_handler");
