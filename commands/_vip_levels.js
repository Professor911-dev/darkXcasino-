/*CMD
  command: /vip_levels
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

// Command: /vip_levels index userId

let data = request.data ? request.data.split(" ") : [];
let levelIndex = parseInt(data[1]) || 0;
let userId = data[2];

// Prevent unauthorized view
if (userId && user.telegramid.toString() !== userId) {
  return Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "⚠️ You are not allowed to view this VIP info.",
    show_alert: true
  });
}

// 🔹 Stake-style VIP Levels (20% less than original)
let vipLevels = [
  { name: "🚫 None",        badge: "🚫 None",      wager: 0,        rakeback24h: 0.02, weekly: 0.05, monthly: 0.10 },
  { name: "🥉 Bronze",      badge: "🥉 Bronze",    wager: 40000,    rakeback24h: 0.10, weekly: 0.25, monthly: 0.50 },       // 50k * 0.8
  { name: "🥈 Silver",      badge: "🥈 Silver",    wager: 200000,   rakeback24h: 0.20, weekly: 0.50, monthly: 1.00 },     // 2.5L * 0.8
  { name: "🥇 Gold",        badge: "🥇 Gold",      wager: 600000,   rakeback24h: 0.30, weekly: 0.75, monthly: 1.50 },     // 7.5L * 0.8
  { name: "💠 Platinum",    badge: "💠 Platinum",  wager: 1600000,  rakeback24h: 0.40, weekly: 1.00, monthly: 2.00 },     // 20L * 0.8
  { name: "💎 Diamond",     badge: "💎 Diamond",   wager: 4000000,  rakeback24h: 0.50, weekly: 1.50, monthly: 3.00 },     // 50L * 0.8
  { name: "👑 Master",      badge: "👑 Master",    wager: 8000000,  rakeback24h: 0.60, weekly: 2.00, monthly: 4.00 },     // 1Cr * 0.8
  { name: "🔥 Grandmaster", badge: "🔥 G.Master",  wager: 16000000, rakeback24h: 0.70, weekly: 2.50, monthly: 5.00 },     // 2Cr * 0.8
  { name: "🌟 Elite",       badge: "🌟 Elite",     wager: 32000000, rakeback24h: 0.80, weekly: 3.00, monthly: 6.00 },     // 4Cr * 0.8
  { name: "🪙 Legend",      badge: "🪙 Legend",    wager: 60000000, rakeback24h: 0.90, weekly: 3.50, monthly: 7.00 },     // 7.5Cr * 0.8
  { name: "🚀 Omega",       badge: "🚀 Omega",     wager: 80000000, rakeback24h: 1.00, weekly: 4.00, monthly: 8.00 }      // 10Cr * 0.8
];

if (levelIndex < 0) levelIndex = 0;
if (levelIndex >= vipLevels.length) levelIndex = vipLevels.length - 1;

let currentLevel = vipLevels[levelIndex];

let vipMsg =
`🏆 <b>VIP Level:</b> ${currentLevel.name}\n` +
`💰 <b>Required Total Wager:</b> ₹${currentLevel.wager.toLocaleString()}\n` +
`🎖️ <b>Badge:</b> ${currentLevel.badge}\n\n` +
`🎁 <b>Perks:</b>\n` +
`• 24h Rakeback: <b>${currentLevel.rakeback24h.toFixed(2)}%</b>\n` +
`• Weekly Rakeback: <b>${currentLevel.weekly.toFixed(2)}%</b>\n` +
`• Monthly Rakeback: <b>${currentLevel.monthly.toFixed(2)}%</b>`;

let keyboard = [];
if (levelIndex > 0)
  keyboard.push({ text: "⬅️ Previous", callback_data: `/vip_levels ${levelIndex - 1} ${userId}` });
if (levelIndex < vipLevels.length - 1)
  keyboard.push({ text: "Next ➡️", callback_data: `/vip_levels ${levelIndex + 1} ${userId}` });

if (request && request.message) {
  Api.editMessageText({
    chat_id: chat.chatid,
    message_id: request.message.message_id,
    text: vipMsg,
    parse_mode: "HTML",
    reply_markup: { inline_keyboard: [keyboard] }
  });
} else {
  Api.sendMessage({
    chat_id: chat.chatid,
    text: vipMsg,
    parse_mode: "HTML",
    reply_markup: { inline_keyboard: [keyboard] }
  });
}
