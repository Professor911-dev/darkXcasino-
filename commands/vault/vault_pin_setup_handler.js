/*CMD
  command: vault_pin_setup_handler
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

if (!User.getProperty("pin_setup")) return;

let pin = message.trim();

if (!/^\d{4}$/.test(pin)) {
  Bot.sendMessage("❌ Invalid PIN. Enter a 4-digit number.");
  return;
}

User.setProperty("vault_pin", pin, "string");
User.setProperty("pin_setup", false, "boolean");
Bot.sendMessage("✅ Your vault PIN has been set successfully!");
