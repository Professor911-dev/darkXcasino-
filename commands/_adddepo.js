/*CMD
  command: /adddepo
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

// 👑 Replace with your admin Telegram ID
let adminId = 5075000706;

if (user.telegramid != adminId) {
  return Api.sendMessage({
    text: "🚫 You are not authorized to use this command.",
    parse_mode: "Markdown"
  });
}

let raw = params ? params.split(" ") : [];
let amount = parseFloat(raw[0]);
let currency = raw[1] || "USDT";

if (!amount || isNaN(amount)) {
  return Api.sendMessage({
    text: "❌ *Invalid format!*\nUse like: `/adddepo 20 USDT`",
    parse_mode: "Markdown"
  });
}

// ✅ Add balance
let bal = Libs.ResourcesLib.userRes("balance");
bal.add(amount);

// 💰 Update house balance
let houseBal = Bot.getProperty("house_balance") || 0;
houseBal += amount;
Bot.setProperty("house_balance", houseBal, "float");

// 🧾 Log Transaction
let txnsKey = "txns_" + user.telegramid;
let txns = Bot.getProperty(txnsKey) || [];

txns.push({
  type: "Deposit",
  amount: amount,
  currency: currency,
  status: "Paid",
  time: new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" })
});

Bot.setProperty(txnsKey, txns, "json");

Api.sendMessage({
  text: `✅ *Fake deposit added!*\n💵 Amount: *$${amount.toFixed(2)} ${currency}*\n📦 New Balance: *$${bal.value().toFixed(2)}*`,
  parse_mode: "Markdown"
});
