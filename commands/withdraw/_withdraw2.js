/*CMD
  command: /withdraw2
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

var wallet = User.getProp("wallet");
var withdrawAmount = User.getProp("withdrawAmount") || 0;
var mid = request.message?.message_id;
var payoutKey = Bot.getProp("payoutKey");

if (!payoutKey) {
  return Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Payout key is missing! Please contact support.",
    show_alert: true
  });
}

if (!mid) return;
if (!wallet) {
  return Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "Please set up your wallet address again. We couldn't find it.",
    show_alert: true
  });
}

// Validate wallet format
if (wallet.length !== 42 || !wallet.startsWith("0x")) {
  return Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Invalid Wallet Address!\n\nThe wallet address must be a valid BEP20 address (42 characters long, starting with `0x`).",
    show_alert: true
  });
}

// Check total balance
let balance = Libs.ResourcesLib.userRes("balance");
let tips = Libs.ResourcesLib.userRes("tips");
let total = balance.value() + tips.value();

if (isNaN(withdrawAmount) || withdrawAmount < 5 || withdrawAmount > total) {
  return Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ Invalid Amount!\n\nMinimum: 5$\nMaximum: 100$/daily",
    show_alert: true
  });
}

// Edit message for confirmation
Api.editMessageText({
  message_id: mid,
  text: `*✅ Withdrawal Details Received!*\n\n*Wallet Address:* ${wallet}\n*Amount:* ${withdrawAmount} USDT\n*Network:* BEP-20\n\nYour request is being processed.`,
  parse_mode: "markdown"
});

// Send withdrawal to Oxapay
let webhook = Libs.Webhooks.getUrlFor({
  command: "withdrawWebhook",
  user_id: user.id
});

HTTP.post({
  url: "https://api.oxapay.com/api/send",
  body: {
    key: payoutKey,
    callbackUrl: webhook,
    address: wallet,
    network: "BEP20",
    currency: "USDT",
    description: "User withdrawal",
    amount: withdrawAmount
  },
  success: "/withdrawSuc " + withdrawAmount
});
