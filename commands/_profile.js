/*CMD
  command: /profile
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

let vipLevels = [
  { name: "🚫 None", requiredWager: 0, perks: { rakeback24h: 0.02, weekly: 0.05, monthly: 0.10 } },
  { name: "🥉 Bronze", requiredWager: 40000, perks: { rakeback24h: 0.10, weekly: 0.25, monthly: 0.50 } },       // 50k * 0.8
  { name: "🥈 Silver", requiredWager: 200000, perks: { rakeback24h: 0.20, weekly: 0.50, monthly: 1.00 } },    // 2.5L * 0.8
  { name: "🥇 Gold", requiredWager: 600000, perks: { rakeback24h: 0.30, weekly: 0.75, monthly: 1.50 } },      // 7.5L * 0.8
  { name: "💠 Platinum", requiredWager: 1600000, perks: { rakeback24h: 0.40, weekly: 1.00, monthly: 2.00 } }, // 20L * 0.8
  { name: "💎 Diamond", requiredWager: 4000000, perks: { rakeback24h: 0.50, weekly: 1.50, monthly: 3.00 } },  // 50L * 0.8
  { name: "👑 Master", requiredWager: 8000000, perks: { rakeback24h: 0.60, weekly: 2.00, monthly: 4.00 } },   // 1Cr * 0.8
  { name: "🔥 Grandmaster", requiredWager: 16000000, perks: { rakeback24h: 0.70, weekly: 2.50, monthly: 5.00 } }, // 2Cr * 0.8
  { name: "🌟 Elite", requiredWager: 32000000, perks: { rakeback24h: 0.80, weekly: 3.00, monthly: 6.00 } },   // 4Cr * 0.8
  { name: "🪙 Legend", requiredWager: 60000000, perks: { rakeback24h: 0.90, weekly: 3.50, monthly: 7.00 } },   // 7.5Cr * 0.8
  { name: "🚀 Omega", requiredWager: 80000000, perks: { rakeback24h: 1.00, weekly: 4.00, monthly: 8.00 } }     // 10Cr * 0.8
];
// 🔹 Get User's Total Wager (convert to INR if it's stored in USD)
let totalWagered = Libs.ResourcesLib.userRes("totalWagered").value();

// ⚠️ Agar stored value USD me hai to INR me convert kar:
// totalWagered = totalWagered * usdToInr;

// 🔹 Determine Current Level
let currentLevelIndex = 0;
for (let i = 0; i < vipLevels.length; i++) {
  if (totalWagered >= vipLevels[i].requiredWager) {
    currentLevelIndex = i;
  } else {
    break;
  }
}
let currentLevel = vipLevels[currentLevelIndex];

// 🔹 Find Next Level (if any)
let nextLevel = currentLevelIndex + 1 < vipLevels.length ? vipLevels[currentLevelIndex + 1] : null;

// 🔹 Calculate Progress
let progressPercent = nextLevel
  ? ((totalWagered / nextLevel.requiredWager) * 100).toFixed(0)
  : "100";

let filledBlocks = nextLevel
  ? Math.min(20, Math.floor((progressPercent / 100) * 20))
  : 20;

let progressBar = "▰".repeat(filledBlocks) + "▱".repeat(20 - filledBlocks);

// 🔹 Create Profile Message
let profileText =
  `👤 <b>Your Profile</b>\n\n` +
  `🏷️ Level: ${currentLevel.name}\n` +
  `💸 Total Wagered: ₹${Number(totalWagered).toLocaleString()}\n` +
  `📈 Progress: ${progressPercent}% → ${nextLevel ? nextLevel.name : "MAX"}\n` +
  `${progressBar}\n\n` +
  `🎁 Perks:\n` +
  `• 24h Rakeback: ${currentLevel.perks.rakeback24h}%\n` +
  `• Weekly: ${currentLevel.perks.weekly}%\n` +
  `• Monthly: ${currentLevel.perks.monthly}%\n\n`;

if (nextLevel) {
  let need = nextLevel.requiredWager - totalWagered;
  profileText +=
    `🔓 <b>Next Level: ${nextLevel.name}</b>\n` +
    `• Need: ₹${Number(need).toLocaleString()} more\n` +
    `• 24h: ${currentLevel.perks.rakeback24h}% → ${nextLevel.perks.rakeback24h}%\n` +
    `• Weekly: ${currentLevel.perks.weekly}% → ${nextLevel.perks.weekly}%\n` +
    `• Monthly: ${currentLevel.perks.monthly}% → ${nextLevel.perks.monthly}%\n`;
} else {
  profileText += `🎉 You’ve reached the top level. You’re a true VIP 🚀`;
}

// 🔹 Send Profile
Api.sendMessage({
  chat_id: chat.chatid,
  text: profileText,
  parse_mode: "HTML",
  reply_to_message_id: request.message_id,
  reply_markup: {
    inline_keyboard: [
      [{ text: "⭐️ All VIP Levels", callback_data: `/vip_levels 0 ${user.telegramid}` }]
    ]
  }
});
