/*CMD
  command: /addhb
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


// Command: /addhousebal <amount>

if (user.telegramid != 6968869222) { // yahan sirf number rakho, quotes nahi
  return Bot.sendMessage("❌ You are not authorized to use this command.");
}

let amount = parseFloat(params);
if (isNaN(amount) || amount <= 0) {
  return Bot.sendMessage("❌ Invalid amount. Please use: /addhousebal 10");
}

let res = Libs.ResourcesLib.anotherChatRes("house_balance", "global");
res.add(amount);

Bot.sendMessage(`✅ Added ₹${amount.toFixed(2)} to house balance.\n\n🏦 New Balance: ₹${res.value().toFixed(2)}`);
