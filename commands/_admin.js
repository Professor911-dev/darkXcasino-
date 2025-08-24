/*CMD
  command: /admin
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

let keyboard = [
  [
    { text: "💰 Reset Balances", callback_data: "/resetbal" },
    { text: "📊 Reset Stats", callback_data: "/resetstats" }
  ],
  [
    { text: "📜 Reset History", callback_data: "/resethistory" }
  ]
];

Api.sendMessage({
  chat_id: chat.chatid,
  text: "🛠 Admin Reset Panel:\nChoose what you want to reset.",
  reply_markup: { inline_keyboard: keyboard }
});
