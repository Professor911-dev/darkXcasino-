/*CMD
  command: /depositWebhook
  help: 
  need_reply: false
  auto_retry_time: 
  folder: deposit

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var data = JSON.parse(content);
var alertChannel = Bot.getProp("alertChannel");

let amount = parseFloat(data.payAmount);
let received = parseFloat(data.receivedAmount);
let status = data.status;
let txID = data.txID;
let currency = data.currency;

// Message for user
if (status === "Pending") {
  Api.sendMessage({
    chat_id: user.telegramid,
    text: `<b>Deposit Pending ⏳</b>\nYour deposit ($${amount}) has been registered and is awaiting confirmation.`,
    parse_mode: "html"
  });
}

if (status === "Paid") {
  // ✅ Add balance
  var balance = Libs.ResourcesLib.userRes("balance");
  balance.add(received);

  // ✅ Add to house balance
  var houseBal = Bot.getProperty("house_balance") || 0;
  houseBal += received;
  Bot.setProperty("house_balance", houseBal, "float");

  // ✅ Track global deposits for investor tracking
  var globalDeposits = Bot.getProperty("global_deposits") || 0;
  globalDeposits += received;
  Bot.setProperty("global_deposits", globalDeposits, "float");

  // ✅ Log deposit in transaction history
  let txnsKey = "txns_" + user.telegramid;
  let txns = Bot.getProperty(txnsKey) || [];

  txns.push({
    type: "Deposit",
    amount: received,
    date: new Date().toUTCString(),
    txID: txID
  });

  Bot.setProperty(txnsKey, txns, "json");

  // Confirm message
  Api.sendMessage({
    chat_id: user.telegramid,
    text: `<b>Deposit Confirmed ✅</b>\nYour deposit ($${received}) has been successfully credited to your account.`,
    parse_mode: "html"
  });
}

// Admin or alert channel notify
if (alertChannel) {
  Api.sendMessage({
    chat_id: alertChannel,
    text: `<b>💰 New Deposit Notification</b>

<b>User:</b> <a href="tg://user?id=${user.telegramid}">${user.first_name}</a>
<b>Status:</b> ${status}
<b>Amount:</b> $${amount}
<b>Received:</b> $${received}
<b>Transaction ID:</b> ${txID}
<b>Currency:</b> ${currency}

<b>🌐 Total Deposits Tracked:</b> $${Bot.getProperty("global_deposits") || 0}`,
    parse_mode: "html"
  });
}
