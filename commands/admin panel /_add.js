/*CMD
  command: /add
  help: 
  need_reply: false
  auto_retry_time: 
  folder: admin panel 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var admins = [5075000706, 7729848395, 6968869222];
if (!admins.includes(user.telegramid)) {
  return Bot.sendMessage("Access Denied.");
}

if (!params) {
  Api.sendMessage({
    text: `<b>For adding and removing Balance from other user's, send:</> <code>/add amount user_id</>,\n\n<b>For Example:</>\n<code>/add 150 8059544418</>\n<code>/add -50 8059544418</>`,
    parse_mode: "html"
  });
  return;
}

var paramsArray = params.split(" ");
if (paramsArray.length !== 2) {
  return Bot.sendMessage("Invalid parameters. Use:\n`/add <amount> <user_id>`", { parse_mode: "markdown" });
}

var amount = parseFloat(paramsArray[0]);
var userId = parseInt(paramsArray[1]);

if (isNaN(amount) || isNaN(userId)) {
  return Bot.sendMessage("Invalid amount or user ID. Ensure both are numbers.");
}

var targetBalance = Libs.ResourcesLib.anotherUserRes("balance", userId);
targetBalance.add(amount);

// Update house balance
var houseBalance = Bot.getProperty("house_balance") || 0;
houseBalance += amount;
Bot.setProperty("house_balance", houseBalance, "float");

Bot.sendMessage(
  `✅ Balance updated successfully!\n\n*User ID:* ${userId}\n*Amount:* ${amount > 0 ? "+" : ""}${amount}\n*New Balance:* ${targetBalance.value().toFixed(2)}`,
  { parse_mode: "markdown" }
);
