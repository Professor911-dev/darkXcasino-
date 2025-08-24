/*CMD
  command: /bonus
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

// 🔹 Command: /bonus

let ownerId = user.telegramid;  // jisne command chalayi
let messageText =
`🎁 *Bonuses*

_Play daily, climb ranks, and collect your rewards. Bonuses are added automatically when you qualify—don’t miss out!_

💎 *Weekly Bonus*
Play your favorite games throughout the week to unlock a Friday cash reward. Stay active, and don’t miss your claim.

💎 *Monthly Bonus*
Level up each month by playing and receive a cash bonus at the end of the month. The more you play, the more you earn.`;

// ✅ Inline buttons with ownerId
let buttons = [
  [
    { text: "🎁 Weekly Bonus", callback_data: `/weeklyy ${ownerId}` },
    { text: "🎁 Monthly Bonus", callback_data: `/monthlyy ${ownerId}` }
  ],
  [
    { text: "⬅️ Back", callback_data: `/option ${ownerId}` }
  ]
];

// ✅ Edit or send cleanly
if (request && request.message && request.message.message_id) {
  Api.editMessageText({
    chat_id: chat.chatid,
    message_id: request.message.message_id,
    text: messageText,
    parse_mode: "Markdown",
    reply_markup: { inline_keyboard: buttons }
  });
} else {
  Api.sendMessage({
    chat_id: chat.chatid,
    text: messageText,
    reply_to_message_id: request.message_id,
    parse_mode: "Markdown",
    reply_markup: { inline_keyboard: buttons }
  });
}
