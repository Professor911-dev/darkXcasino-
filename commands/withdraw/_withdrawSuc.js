/*CMD
  command: /withdrawSuc
  help: 
  need_reply: false
  auto_retry_time: 
  folder: withdraw

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var json = JSON.parse(content);

// Send base message
Api.sendMessage({ text: json.message });

if (json.result === 100) {
  Api.sendMessage({
    text: "*✅ Withdraw Successful!*\n\nYour USDT will arrive soon after blockchain confirmation. Stay tuned!",
    parse_mode: "markdown"
  });

  if (params) {
    let amount = parseFloat(params);
    let balance = Libs.ResourcesLib.userRes("balance");
    let tips = Libs.ResourcesLib.userRes("tips");

    if (balance.value() >= amount) {
      balance.add(-amount);
    } else {
      let fromTips = amount - balance.value();
      balance.set(0);
      tips.add(-fromTips);
    }

    // Reduce admin/global balance
    let adminBalance = Libs.ResourcesLib.anotherChatRes("adminBalance", "global");
    adminBalance.add(-amount);

    // ✅ Log withdraw in transaction history
    let txnsKey = "txns_" + user.telegramid;
    let txns = Bot.getProperty(txnsKey) || [];

    txns.push({
      type: "Withdraw",
      amount: amount,
      date: new Date().toUTCString(),
      txID: json.txID || "manual/approved"
    });

    Bot.setProperty(txnsKey, txns, "json");
  }
}
