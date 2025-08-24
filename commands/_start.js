/*CMD
  command: /start
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: /start@gambledicebot
  group: 
CMD*/

var balance = Libs.ResourcesLib.userRes("balance");

// ✅ Store username for future lookup
if (user.username) {
  Bot.setProperty("username_by_id_" + user.telegramid, user.username, "string");
}

// ✅ Add user to groupUsers list if not already present
let groupUsers = Bot.getProperty("groupUsers", []);
if (!groupUsers.includes(user.telegramid)) {
  groupUsers.push(user.telegramid);
  Bot.setProperty("groupUsers", groupUsers, "json");
}

// ✅ Add user to allUserIDs list (for global bonus reset etc.)
let allUsers = Bot.getProperty("allUserIDs") || [];
if (!allUsers.includes(user.telegramid)) {
  allUsers.push(user.telegramid);
  Bot.setProperty("allUserIDs", allUsers, "json");
}

// ✅ Add user to all_users_list for global notifications
let notifUsers = Bot.getProperty("all_users_list", []);
if (!notifUsers.includes(user.telegramid)) {
  notifUsers.push(user.telegramid);
  Bot.setProperty("all_users_list", notifUsers, "json");
}

// ✅ Add user to rain user list
let rainUsers = Bot.getProperty("userList") || [];
if (!rainUsers.includes(user.telegramid)) {
  rainUsers.push(user.telegramid);
  Bot.setProperty("userList", rainUsers, "json");
}

// ✅ Handle private chat
if (request.chat.type === "private") {
  User.setProperty("botUser", user.first_name, "string");

  // 1️⃣ Send WELCOME TEXT
  Api.sendMessage({
    chat_id: chat.chatid,
    text:
`🎰 *Welcome to Dark Casino*

🚀 *Quick Start*
1️⃣ Tap 💳 *Deposit* to fund your wallet  
2️⃣ Join our main hub — @darkXcasino  
3️⃣ Tap 🎮 *Play Games* to begin`,
    parse_mode: "Markdown",
    disable_web_page_preview: true
  });

  // 2️⃣ Send "🎮 Game Menu" with buttons separately
  let buttons = [
    [
      { text: "💳 Deposit", callback_data: "/deposit" },
      { text: "🏦 Withdraw", callback_data: "/withdraw" }
    ],
    [
      { text: "🎮 Play Games", callback_data: "/games" },
      { text: "🤝 Play with Friends", callback_data: "/play_with_friend" }
    ],
    [
      { text: "⚙️ Settings", callback_data: "/option" }
    ]
  ];

  Api.sendMessage({
    chat_id: chat.chatid,
    text: "🏠 *Main Menu*\n\n💸 *Balance:* *₹" + balance.value().toFixed(2) + "*",
    parse_mode: "Markdown",
    reply_markup: { inline_keyboard: buttons }
  });

  return;
}

// ✅ Group or non-private fallback message
Api.sendMessage({
  chat_id: chat.chatid,
  text:
`🎰 *Welcome to Dark Casino*

💡 Use /balance to check funds  
🎮 Type /games to start playing  
🔗 Join our lobby: @darkXcasino

⚡ Fast. Clean. Real Crypto Action.`,
  parse_mode: "Markdown",
  disable_web_page_preview: true
});
