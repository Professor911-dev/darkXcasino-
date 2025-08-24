/*CMD
  command: /update_ltc_rate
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

HTTP.get({
  url: "https://api.coingecko.com/api/v3/simple/price?ids=litecoin&vs_currencies=usd",
  success: "/setLtcRate"
});
