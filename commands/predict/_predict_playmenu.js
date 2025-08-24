/*CMD
  command: /predict_playmenu
  help: 
  need_reply: false
  auto_retry_time: 
  folder: predict

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// ✅ Uses editMessageText cleanly
// ✅ If cannot edit (expired msg), sends fallback

try {
  Api.editMessageText({
    chat_id: chat.chatid,
    message_id: request.message.message_id, // edit the triggering message
    text:
      `🎲 *Dice Prediction*\n\n` +
      `Try to guess the outcome of the dice!\n\n` +
      `Tip: to quickly start the game, type /predict <bet>\n\n` +
      `*Examples:*\n` +
      `/predict 10 - bet $10\n` +
      `/predict half - bet half of the balance\n` +
      `/predict all - go all-in`,
    parse_mode: "Markdown",
    reply_markup: {
      inline_keyboard: [
        [
          { text: "✅ Play", callback_data: "/predict" },
          { text: "ℹ️ Rules", callback_data: "/dice_rules" }
        ],
        [
          { text: "⬅️ Back", callback_data: "/games" }
        ]
      ]
    }
  });
} catch (e) {
  // Fallback if the message is too old to edit
  Api.sendMessage({
    chat_id: chat.chatid,
    text:
      `🎲 *Dice Prediction*\n\n` +
      `Try to guess the outcome of the dice!\n\n` +
      `Tip: to quickly start the game, type /predict <bet>\n\n` +
      `*Examples:*\n` +
      `/predict 10 - bet $10\n` +
      `/predict half - bet half of the balance\n` +
      `/predict all - go all-in`,
    parse_mode: "Markdown",
    reply_markup: {
      inline_keyboard: [
        [
          { text: "✅ Play", callback_data: "/predict" },
          { text: "ℹ️ Rules", callback_data: "/dice_rules" }
        ],
        [
          { text: "⬅️ Back", callback_data: "/back_menu" }
        ]
      ]
    }
  });
}
