/*CMD
  command: /withdraw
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

// Allow only private chat
if (chat.chat_type != "private") {
  Api.sendMessage({
    text: "⚠️ This feature works only in private chat. Please message the bot directly in DM.",
    parse_mode: "Markdown"
  });
  return;
}

var wallet = User.getProp("wallet");
var mid = request.message?.message_id;
var withdrawAmount = User.getProp("withdrawAmount") || 0;
var balance = Libs.ResourcesLib.userRes("balance");

var keypad = {
  inline_keyboard: [
    [
      { text: "Change Wallet", callback_data: "/setWallet" },
      { text: "Home 🏠", callback_data: "/home" }
    ],
    [
      { text: "1️⃣", callback_data: "/addwithdraw 1" },
      { text: "2️⃣", callback_data: "/addwithdraw 2" },
      { text: "3️⃣", callback_data: "/addwithdraw 3" }
    ],
    [
      { text: "4️⃣", callback_data: "/addwithdraw 4" },
      { text: "5️⃣", callback_data: "/addwithdraw 5" },
      { text: "6️⃣", callback_data: "/addwithdraw 6" }
    ],
    [
      { text: "7️⃣", callback_data: "/addwithdraw 7" },
      { text: "8️⃣", callback_data: "/addwithdraw 8" },
      { text: "9️⃣", callback_data: "/addwithdraw 9" }
    ],
    [
      { text: "▫️", callback_data: "/addwithdraw ." },
      { text: "0️⃣", callback_data: "/addwithdraw 0" },
      { text: "❌", callback_data: "/addwithdraw cut" }
    ],
    [{ text: "✅ Confirm Amount", callback_data: "/withdraw2" }]
  ]
};

if (!mid) {
  Api.sendMessage({
    text: "*Are you sure you want to withdraw your money?*",
    parse_mode: "markdown",
    reply_markup: {
      inline_keyboard: [
        [{ text: "✅ Confirm", callback_data: "/withdraw" }],
        [{ text: "Cancel ❌", callback_data: "/home" }]
      ]
    }
  });
  return;
}

if (!wallet) {
  Api.editMessageText({
    message_id: mid,
    text: "*Your USDT wallet is not set. Please set it up first.*",
    parse_mode: "markdown",
    reply_markup: {
      inline_keyboard: [
        [{ text: "Set Up USDT Wallet", callback_data: "/setWallet" }],
        [{ text: "Cancel ❌", callback_data: "/home" }]
      ]
    }
  });
  return;
}

Api.editMessageText({
  message_id: mid,
  text: `*Withdrawal Details*\n\n*Address:* ${wallet}\n*Amount:* ${withdrawAmount}\n*Balance:* ${balance.value().toFixed(2)}\n\nPlease enter your withdrawal amount using the buttons below.`,
  parse_mode: "markdown",
  reply_markup: keypad
});
