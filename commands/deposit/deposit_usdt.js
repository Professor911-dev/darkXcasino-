/*CMD
  command: deposit_usdt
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

// CMD: deposit_usdt

let address = User.getProperty("depAddress_USDT");
let depoApi = Bot.getProperty("depoApi");

if (address) {
  Api.sendMessage({
    text: "*💳 USDT Deposit (BEP20)*\n\nSend any amount to the address below:\n\n*Address:*\n`" + address + "`\n\n*Network: BEP20*",
    parse_mode: "Markdown"
  });
} else {
  let callurl = Libs.Webhooks.getUrlFor({
    command: "/onAddress_USDT",
    user_id: user.id
  });

  HTTP.post({
    url: "https://api.oxapay.com/merchants/request/staticaddress",
    body: {
      merchant: depoApi,
      currency: "USDT",
      network: "BEP20",
      callbackUrl: callurl
    },
    success: "/onAddress_USDT"
  });
}
