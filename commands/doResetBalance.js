/*CMD
  command: doResetBalance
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

let adminID = 5075000706; // 🔁 Replace with same Telegram ID here

if (user.telegramid == adminID) {
  // Skip resetting admin's balance
  return;
}

let bal = Libs.ResourcesLib.userRes("balance");
bal.set(0);

// No messages sent — silent reset
