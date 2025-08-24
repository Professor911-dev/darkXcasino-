/*CMD
  command: vault_input_handler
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

let mode = User.getProperty("vault_mode");
if (!mode) return;

let amount = parseFloat(message);
if (!amount || amount <= 0) {
  Bot.sendMessage("❌ Invalid amount. Enter a positive number.");
  return;
}

let balance = Libs.ResourcesLib.userRes("balance");
let vault = Libs.ResourcesLib.userRes("vault");

if (mode === "deposit") {
  if (balance.value() < amount) {
    Bot.sendMessage("❌ Not enough balance.");
    return;
  }

  balance.remove(amount);
  vault.add(amount);
  Bot.sendMessage(`✅ Deposited ${amount.toFixed(2)}$ into vault.`);
}

if (mode === "withdraw") {
  if (vault.value() < amount) {
    Bot.sendMessage("❌ Not enough vault balance.");
    return;
  }

  vault.remove(amount);
  balance.add(amount);
  Bot.sendMessage(`✅ Withdrawn ${amount.toFixed(2)}$ from vault.`);
}

User.setProperty("vault_mode", null);
