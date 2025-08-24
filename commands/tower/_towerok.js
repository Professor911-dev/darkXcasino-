/*CMD
  command: /towerok
  help: 
  need_reply: false
  auto_retry_time: 
  folder: tower

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// 🔹 Command: /tower

var bet = 1.00;
var balance = Libs.ResourcesLib.userRes("balance").value();
if (isNaN(balance)) { balance = 0; }

User.setProperty("tower_bet", bet);

// ❌ Removed tower_data with owner_id lock

let messageText =
"🐒 *Monkey Tower*\n\n" +
"Your mission is to climb to the top of the tree and collect the 🍌 bananas.\n\n" +
"To quickly start the game, type:\n\n" +
"`/tower <bet>`\n\n" +
"*Examples:*\n" +
"• `/tower 10` - bet $10\n" +
"• `/tower half` - bet half of your balance\n" +
"• `/tower all` - go all-in\n\n" +
"When ready, tap 'Play' below to start.";

Api.editMessageText({
  chat_id: chat.chatid,
  message_id: request.message.message_id,
  text: messageText,
  parse_mode: "Markdown",
  disable_web_page_preview: true,
  reply_markup: {
    inline_keyboard: [
      [
        { text: "✅ Play", callback_data: "/tower" },
        { text: "ℹ️ Rules", callback_data: "/tower_rulesm" }
      ],
      [
        { text: "⬅️ Back", callback_data: "/original" }
      ]
    ]
  }
});
