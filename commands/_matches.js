/*CMD
  command: /matches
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

let gameHistoryKey = "game_history_" + user.telegramid;
let history = Bot.getProperty(gameHistoryKey, []);

// Default page number (agar user ka property set nahi hai to 0 rakho)
let page = User.getProperty("history_page") || 0;
let perPage = 10;

// Total pages
let totalPages = Math.ceil(history.length / perPage);

if (!history || history.length === 0) {
  let noHistoryMsg = "❌ No Game History Found.";
  if (request && request.message) {
    Api.editMessageText({
      chat_id: chat.chatid,
      message_id: request.message.message_id,
      text: noHistoryMsg,
      parse_mode: "html",
      reply_markup: {
        inline_keyboard: [[{ text: "⬅️ Back", callback_data: "/stats" }]]
      }
    });
  } else {
    Api.sendMessage({
      chat_id: chat.chatid,
      text: noHistoryMsg,
      parse_mode: "html",
      reply_markup: {
        inline_keyboard: [[{ text: "⬅️ Back", callback_data: "/stats" }]]
      }
    });
  }
  return;
}

// 🎮 Game Emojis
let gameEmojis = {
  "Rocket": "🚀",
  "Tower": "🐒",
  "Dice": "🎲",
  "Darts": "🎯",
  "Highlow": "〽️",
  "Basketball": "🏀",
  "Football": "⚽",
  "Bowling": "🎳",
  "Dice Roulette": "🔮",
  "Limbo": "⚡",
  "Pump": "🎈"
};

let msg = `📜 Game History (Page ${page + 1}/${totalPages}):\n\n`;

// Start & End index
let start = history.length - (page + 1) * perPage;
let end = history.length - page * perPage;

if (start < 0) start = 0;

for (let i = end - 1; i >= start; i--) {
  let entry = history[i];
  let emoji = gameEmojis[entry.game] || "🎮";

  let status = (entry.result.toLowerCase() === "win") 
                 ? "✅" 
                 : (entry.result.toLowerCase() === "draw" ? "🤝" : "❌");

  let dateOnly = entry.date.split("T")[0];

  msg += `${status} | ${emoji} | ${dateOnly} | Bet: ₹${entry.bet.toFixed(2)}\n`;
}

// Navigation buttons
let buttons = [];

if (page > 0) {
  buttons.push({ text: "⬅️ Prev", callback_data: "/history_prev" });
}
if (page < totalPages - 1) {
  buttons.push({ text: "Next ➡️", callback_data: "/history_next" });
}

let finalKeyboard = [buttons];
finalKeyboard.push([{ text: "⬅️ Back", callback_data: "/stats" }]);

// ✅ Send/Edit condition
if (request && request.message) {
  Api.editMessageText({
    chat_id: chat.chatid,
    message_id: request.message.message_id,
    text: msg,
    parse_mode: "Markdown",
    reply_markup: { inline_keyboard: finalKeyboard }
  });
} else {
  Api.sendMessage({
    chat_id: chat.chatid,
    text: msg,
    parse_mode: "Markdown",
    reply_to_message_id: request ? request.message_id : undefined,
    reply_markup: { inline_keyboard: finalKeyboard }
  });
}
