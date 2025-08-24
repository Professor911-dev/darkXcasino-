/*CMD
  command: /towermaxbet
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Set maxbet

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// CMD: /towmaxbet <amount>
let admin_id = 6968869222; // 🔥 apna Telegram ID daal

if (user.telegramid !== admin_id) {
  return Bot.sendMessage("❌ You are not authorized to set max bet.");
}

let args = params ? params.trim().split(" ") : [];

if (args.length < 1 || isNaN(parseFloat(args[0]))) {
  return Bot.sendMessage("⚙️ Usage: /towmaxbet <amount>");
}

let newMaxBet = parseFloat(args[0]);

Bot.setProperty("tower_maxbet", newMaxBet, "float");
Bot.sendMessage(`✅ Max bet for 🏰 Tower set to ₹${newMaxBet.toFixed(2)}`);
