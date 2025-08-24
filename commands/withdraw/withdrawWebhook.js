/*CMD
  command: withdrawWebhook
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

let data = JSON.parse(content);
var alertChannel = Bot.getProp("alertChannel");

// Withdraw amount as float
var withdrawAmount = parseFloat(data.amount);

// Subtract withdraw amount from adminBalance
var adminBalance = Libs.ResourcesLib.anotherChatRes("adminBalance", "global");
adminBalance.add(-withdrawAmount);  // Ghat jayega

// Send notification to the user
Api.sendMessage({
  text: `<b>Withdraw Notification</b>\n\n<b>Status:</b> ${data.status}\n<b>Track ID:</b> ${data.trackId}\n<b>Transaction ID:</b> ${data.txID}\n<b>Wallet Address:</b> ${data.address}\n<b>Amount:</b> ${data.amount} ${data.currency}\n<b>Price:</b> $${data.price}\n<b>Network:</b> ${data.network}`,
  parse_mode: "HTML"
});

// If alertChannel is set, send notification there
if (alertChannel) {
  Api.sendMessage({
    chat_id: alertChannel,
    text: `<b>Withdraw Notification</b>\n\n<b>Status:</b> ${data.status}\n<b>Track ID:</b> ${data.trackId}\n<b>User:</b> <a href="tg://user?id=${user.telegramid}">${user.first_name}</a>\n<b>Transaction ID:</b> ${data.txID}\n<b>Wallet Address:</b> ${data.address}\n<b>Amount:</b> ${data.amount} ${data.currency}\n<b>Price:</b> $${data.price}\n<b>Network:</b> ${data.network}`,
    parse_mode: "HTML"
  });
}
