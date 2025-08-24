/*CMD
  command: /bethistory
  help: 
  need_reply: false
  auto_retry_time: 
  folder: sports

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// CMD: /bethistory

let history = Bot.getProperty("bet_history_" + user.telegramid, []);
if (!history || history.length === 0) {
  return Bot.sendMessage("📭 You have no bet history.");
}

let recent5 = history.slice(-5).reverse();

let messages = recent5.map(bet => {
  let statusEmoji = bet.status === "active" ? "⏳" : (bet.status === "won" ? "✅" : "❌");
  return `${statusEmoji} *${bet.question}*\nBet: ${bet.option}\nAmount: $${bet.amount}\nStatus: ${bet.status.toUpperCase()}\nTime: ${new Date(bet.time).toLocaleString()}`;
});

let messageText = `🗂 *Your Last 5 Bets:*\n\n${messages.join("\n\n")}`;

let buttons = [
  [{ text: "🔙 Back", callback_data: "/bet" }]
];

if (request && request.message) {
  Api.editMessageText({
    chat_id: chat.chatid,
    message_id: request.message.message_id,
    text: messageText,
    disable_web_page_preview: true,
    parse_mode: "Markdown",
    reply_markup: { inline_keyboard: buttons }
  });
} else {
  Api.sendMessage({
    chat_id: chat.chatid,
    text: messageText,
    disable_web_page_preview: true,
    parse_mode: "Markdown",
    reply_markup: { inline_keyboard: buttons }
  });
}
