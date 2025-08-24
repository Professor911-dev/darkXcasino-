/*CMD
  command: /t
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

// Command: /transaction

let txnsKey = "txns_" + user.telegramid;
let txns = Bot.getProperty(txnsKey) || [];

if (txns.length === 0) {
  return Api.sendMessage({
    text: "📭 *No transaction history found.*",
    parse_mode: "Markdown"
  });
}

// Show recent 10 (or fewer)
let recentTxns = txns.slice(-10).reverse();
let msg = `📊 *Deposit & Withdraw History:*\n\n`;

for (let i = 0; i < recentTxns.length; i++) {
  let tx = recentTxns[i];
  let index = i + 1;

  let emoji = tx.type === "Deposit" ? "💳" : "🏦";
  let sign = tx.type === "Deposit" ? "+" : "-";

  msg += `*${index}️⃣ ${emoji} ${tx.type}* — ${sign}${parseFloat(tx.amount).toFixed(2)} ${tx.currency}\n`;
  msg += `🗓️ ${tx.time}\n\n`;
}

Api.sendMessage({
  text: msg,
  parse_mode: "Markdown"
});
