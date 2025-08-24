/*CMD
  command: deposit_ltc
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

// CALLBACK: deposit_ltc

let apiKey = Bot.getProperty("oxapay_api_key");
if (!apiKey) return Api.answerCallbackQuery({ callback_query_id: request.id, text: "❌ API Key not set.", show_alert: true });

let options = {
  method: "POST",
  url: "https://api.oxapay.com/merchant/deposit-address",
  body: {
    api_key: apiKey,
    currency: "LTC",
    network: "LTC",
    static: true
  },
  headers: { "Content-Type": "application/json" }
};

HTTP.request(options, (res) => {
  if (!res || res.status_code != 200) {
    return Api.sendMessage("❌ Failed to generate deposit address. Try again later.");
  }

  let data = JSON.parse(res.body);
  if (!data.status || data.status != "success") {
    return Api.sendMessage("❌ " + data.message || "Error generating address.");
  }

  Api.sendMessage("🪙 *LTC Deposit Address:*\n\n`" + data.address + "`", { parse_mode: "Markdown" });
});
