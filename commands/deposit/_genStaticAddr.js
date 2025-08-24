/*CMD
  command: /genStaticAddr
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

let coin = params; // Example: "ltc" or "usdtbep20"
let user_id = user.telegramid;

if (!coin) {
  Bot.sendMessage("❗ Please select a coin.");
  return;
}

let payload = {
  coin: coin,
  uid: String(user_id)
};

HTTP.post({
  url: "https://api.oxapay.com/v1/static-address",
  headers: {
    "Content-Type": "application/json",
    "merchant_api_key": Bot.getProperty("oxapay_api_key") // Make sure it's set
  },
  body: JSON.stringify(payload),
  success: function(res) {
    let data = JSON.parse(res.content);
    if (data.result === 100) {
      let address = data.address;

      // Save address to user properties
      User.setProperty(coin + "_addr", address, "string");

      Bot.sendMessage(
        "✅ Your *" + coin.toUpperCase() + "* Deposit Address:\n\n`" +
        address + "`\n\n💡 Send your funds here. This address is linked to your account."
      );
    } else {
      Bot.sendMessage("❌ Failed to get address.\n🔴 " + data.message);
    }
  }
});
