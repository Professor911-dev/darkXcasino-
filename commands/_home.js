/*CMD
  command: /home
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

// 🔹 Ensure 'params' always available
if (!params) {
  params = user.id.toString();
}

// 🔹 Split params safely
var parts = params.split(" ");
var allowedUserId = parts[0];

// 🔒 Restrict button access
if (user.id != allowedUserId) {
  return Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "🚫 This button is not for you!",
    show_alert: true
  });
}

// 🧹 Clear previous withdraw value
User.setProperty("withdrawAmount", null);

// 💰 User balance
var balance = Libs.ResourcesLib.userRes("balance");

// 🎛️ Inline buttons layout with secure user id passing
let buttons = [
  [
    { text: "💳 Deposit", callback_data: "/deposit " + user.id },
    { text: "🏦 Withdraw", callback_data: "/withdraw " + user.id }
  ],
  [
    { text: "🎮 Play Games", callback_data: "/games " + user.id },
    { text: "🤝 Play with Friends", callback_data: "/play_with_friend " + user.id }
  ],
  [
    { text: "⚙️ Settings", callback_data: "/option " + user.id }
  ]
];

// 📝 Clean single text to show
let gameMenuText = "🎮 *Game Menu*\n\n💸 *Balance:* *₹" + balance.value().toFixed(2) + "*";

// 📩 Edit if possible, else send new
let mid = request?.message?.message_id;

if (chat.chat_type === "private") {
  if (mid) {
    Api.editMessageText({
      chat_id: chat.chatid,
      message_id: mid,
      text: gameMenuText,
      parse_mode: "Markdown",
      disable_web_page_preview: true,
      reply_markup: { inline_keyboard: buttons }
    });
  } else {
    Api.sendMessage({
      chat_id: chat.chatid,
      text: gameMenuText,
      parse_mode: "Markdown",
      disable_web_page_preview: true,
      reply_markup: { inline_keyboard: buttons }
    });
  }
  return;
}

// 🧹 Clean up in groups
if (request?.message?.message_id) {
  Api.deleteMessage({
    chat_id: chat.chatid,
    message_id: request.message.message_id
  });
}
