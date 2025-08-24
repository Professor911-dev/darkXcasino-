/*CMD
  command: /profit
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

// 🔹 Command: /stats

// Fetch global tracked deposits and withdrawals
var globalDeposits = Bot.getProperty("global_deposits") || 0;
var globalWithdrawals = Bot.getProperty("global_withdrawals") || 0;

// Fetch house balance using ResourcesLib as you use
let houseBalance = Libs.ResourcesLib.anotherChatRes("house_balance", "global").value();
let formattedHouseBal = "$" + houseBalance.toFixed(2);

// Approx profit calculation
var profit = globalDeposits - globalWithdrawals;

// Investor share (70%)
var investorShare = profit * 0.70;

// Send stats report
Api.sendMessage({
  text:
`📊 *Bot Stats*

💰 *Total Deposits:* $${globalDeposits.toFixed(2)}
💸 *Total Withdrawals:* $${globalWithdrawals.toFixed(2)}
🏦 *Current House Balance:* ${formattedHouseBal}

📈 *Approx Profit:* $${profit.toFixed(2)}
🤝 *Investor Share (70%):* $${investorShare.toFixed(2)}

_Use this to track weekly settlements with your investor._`,
  parse_mode: "Markdown",
  reply_to_message_id: request.message_id
});
