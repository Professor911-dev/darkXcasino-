/*CMD
  command: /bal
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: /bal@gumlingsbot
  group: 
CMD*/

// 📌 Auto USDT rate update every 30 sec silently
var lastUpdate = Libs.ResourcesLib.anotherChatRes("usdt_last_update", "global");
var now = Date.now();

if (now - lastUpdate.value() > 30 * 1000) { // 30 sec
  HTTP.get({
    url: "https://api.coingecko.com/api/v3/simple/price?ids=tether&vs_currencies=inr",
    success: "/autoUsdtUpdateHandler"
  });
  lastUpdate.set(now);
}

// 📌 Balance display with INR first and USDT equivalent
var bal = Libs.ResourcesLib.userRes("balance");   // Balance stored in INR
var usdtRate = Bot.getProperty("usdt_rate") || 85; // fallback 1 USDT = ₹85
var usdtAmount = bal.value() / usdtRate;

let isGroup = chat.chat_type == "group" || chat.chat_type == "supergroup";

let msg = {
  text: `Your balance: *₹${bal.value().toFixed(2)}* (≈ ${usdtAmount.toFixed(2)} USDT)`,
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: [
      [
        { text: "💳 Deposit", url: "https://t.me/DarkXCasino_bot?start=deposit" },
        { text: "💰 Withdraw", url: "https://t.me/DarkXCasino_bot?start=balance" }
      ]
    ]
  }
};

if (isGroup) {
  msg.reply_to_message_id = request.message_id;
}

Api.sendMessage(msg);
