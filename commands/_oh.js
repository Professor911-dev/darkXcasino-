/*CMD
  command: /oh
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

// Command: /profile

// 🔹 Define VIP Levels with wager and rakeback
let vipLevels = [
  { name: "🚫 None",        requiredWager: 0,        rakeback24h: 0.02, weekly: 0.05, monthly: 0.10 },
  { name: "🥉 Bronze",      requiredWager: 40000,    rakeback24h: 0.10, weekly: 0.25, monthly: 0.50 },
  { name: "🥈 Silver",      requiredWager: 200000,   rakeback24h: 0.20, weekly: 0.50, monthly: 1.00 },
  { name: "🥇 Gold",        requiredWager: 600000,   rakeback24h: 0.30, weekly: 0.75, monthly: 1.50 },
  { name: "💠 Platinum",    requiredWager: 1600000,  rakeback24h: 0.40, weekly: 1.00, monthly: 2.00 },
  { name: "💎 Diamond",     requiredWager: 4000000,  rakeback24h: 0.50, weekly: 1.50, monthly: 3.00 },
  { name: "👑 Master",      requiredWager: 8000000,  rakeback24h: 0.60, weekly: 2.00, monthly: 4.00 },
  { name: "🔥 Grandmaster", requiredWager: 16000000, rakeback24h: 0.70, weekly: 2.50, monthly: 5.00 },
  { name: "🌟 Elite",       requiredWager: 32000000, rakeback24h: 0.80, weekly: 3.00, monthly: 6.00 },
  { name: "🪙 Legend",      requiredWager: 60000000, rakeback24h: 0.90, weekly: 3.50, monthly: 7.00 },
  { name: "🚀 Omega",       requiredWager: 80000000, rakeback24h: 1.00, weekly: 4.00, monthly: 8.00 }
];

// 🔹 Get User's Total Wagered
let totalWagered = Libs.ResourcesLib.userRes("totalWagered").value();

// 🔹 Determine Current and Next Level
let currentLevelIndex = 0;
for (let i = 0; i < vipLevels.length; i++) {
  if (totalWagered >= vipLevels[i].requiredWager) {
    currentLevelIndex = i;
  } else {
    break;
  }
}

let currentLevel = vipLevels[currentLevelIndex];
let nextLevel = currentLevelIndex < vipLevels.length - 1 ? vipLevels[currentLevelIndex + 1] : null;

// 🔹 Progress Calculation
let progressPercent = nextLevel
  ? ((totalWagered / nextLevel.requiredWager) * 100).toFixed(0)
  : "100";

// 🔹 Progress Bar
let filledBlocks = nextLevel
  ? Math.min(20, Math.floor((progressPercent / 100) * 20))
  : 20;
let progressBar = "▰".repeat(filledBlocks) + "▱".repeat(20 - filledBlocks);

// 🔹 Profile Text
let profileText =
  `👤 <b>Your Profile</b>\n\n` +
  `🏷️ Level: ${currentLevel.name}\n` +
  `💸 Total Wagered: ₹${totalWagered.toLocaleString()}\n` +
  `📈 Progress: ${progressPercent}% → ${nextLevel ? nextLevel.name : "Maxed"}\n` +
  `${progressBar}\n\n` +
  `🎁 ${currentLevel.name} Perks:\n` +
  `• 24h Rakeback: ${currentLevel.rakeback24h}%\n` +
  `• Weekly Rakeback: ${currentLevel.weekly}%\n` +
  `• Monthly Rakeback: ${currentLevel.monthly}%\n\n`;

if (nextLevel) {
  let needAmount = (nextLevel.requiredWager - totalWagered).toLocaleString();
  profileText +=
    `🔓 Next Tier: ${nextLevel.name}\n` +
    `• Need: ₹${needAmount} more\n` +
    `• 24h: ${currentLevel.rakeback24h}% → ${nextLevel.rakeback24h}%\n` +
    `• Weekly: ${currentLevel.weekly}% → ${nextLevel.weekly}%\n` +
    `• Monthly: ${currentLevel.monthly}% → ${nextLevel.monthly}%`;
}

// 🔹 Buttons
let buttons = [
  [
    { text: "⭐️ All VIP Levels", callback_data: `/vip_levels 0 ${user.telegramid}` }
  ],
  [
    { text: "🔙 Back", callback_data: "/option" }
  ]
];

// 🔹 Send or Edit Message
if (request.message && request.message.message_id) {
  Api.editMessageText({
    chat_id: chat.chatid,
    message_id: request.message.message_id,
    text: profileText,
    parse_mode: "HTML",
    reply_markup: { inline_keyboard: buttons }
  });
} else {
  Api.sendMessage({
    chat_id: chat.chatid,
    text: profileText,
    parse_mode: "HTML",
    reply_markup: { inline_keyboard: buttons }
  });
}
