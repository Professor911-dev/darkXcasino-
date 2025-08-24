/*CMD
  command: vault_pin_check_handler
  help: 
  need_reply: true
  auto_retry_time: 
  folder: vault

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (!User.getProperty("vault_check")) return;

let pin = message.trim();
let correctPin = User.getProperty("vault_pin");

if (pin === correctPin) {
  User.setProperty("vault_locked", false, "boolean");
  User.setProperty("vault_check", false, "boolean");
  Bot.sendMessage("✅ Correct PIN! Vault unlocked.");
} else {
  Bot.sendMessage("❌ Incorrect PIN. Try again or use /unlock.");
}
