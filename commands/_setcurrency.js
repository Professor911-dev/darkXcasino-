/*CMD
  command: /setcurrency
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

var buttons = [
  [
    { text: "🇮🇳 INR", callback_data: "/setcurr INR" },
    { text: "💵 USDT", callback_data: "/setcurr USDT" }
  ]
];

Api.sendMessage({
  text: "🔄 Select your preferred currency:",
  reply_markup: { inline_keyboard: buttons }
});
