/*CMD
  command: /ok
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

let totalWagered = Libs.ResourcesLib.userRes("totalWagered").value();
let userId = user.telegramid;

let vipLevels = [
  { name: "🚫 None", wager: 0, weekly: 0.05, monthly: 0.10 },
  { name: "🥉 Bronze", wager: 500, weekly: 0.25, monthly: 0.50 },
  { name: "🥈 Silver", wager: 2500, weekly: 0.50, monthly: 1.00 },
  { name: "🥇 Gold", wager: 7500, weekly: 0.75, monthly: 1.50 },
  { name: "💠 Platinum", wager: 20000, weekly: 1.00, monthly: 2.00 },
  { name: "💎 Diamond", wager: 50000, weekly: 1.50, monthly: 3.00 },
  { name: "👑 Master", wager: 100000, weekly: 2.00, monthly: 4.00 },
  { name: "🔥 G.Master", wager: 200000, weekly: 2.50, monthly: 5.00 },
  { name: "🌟 Elite", wager: 400000, weekly: 3.00, monthly: 6.00 },
  { name: "🪙 Legend", wager: 750000, weekly: 3.50, monthly: 7.00 },
  { name: "🚀 Omega", wager: 1000000, weekly: 4.00, monthly: 8.00 }
];

// Determine current level
let currentLevel = vipLevels[0];
for (let i = 0; i < vipLevels.length; i++) {
  if (totalWagered >= vipLevels[i].wager) {
    currentLevel = vipLevels[i];
  }
}

// Determine next level
let currentIndex = vipLevels.indexOf(currentLevel);
let nextIndex = Math.min(currentIndex + 1, vipLevels.length - 1);
let nextLevel = vipLevels[nextIndex];
let toNext = nextLevel.wager - totalWagered;
if (toNext < 0) { toNext = 0; }

// Calculate dynamic bonus
let weeklyBonusPercent = currentLevel.weekly;
let bonusAmount = ((totalWagered * weeklyBonusPercent) / 100).toFixed(2);

// Calculate time left to claim
let claimInterval = 24 * 60 * 60 * 1000; // 24 hours
let lastClaim = Bot.getProperty("last_claim_" + userId);
let now = Date.now();
let nextClaimTime = lastClaim ? (lastClaim + claimInterval) : now;
let timeLeftMs = nextClaimTime - now;

let timeLeftText;
if (timeLeftMs <= 0) {
  timeLeftText = "Now";
} else {
  let hours = Math.floor(timeLeftMs / (1000 * 60 * 60));
  let minutes = Math.floor((timeLeftMs % (1000 * 60 * 60)) / (1000 * 60));
  timeLeftText = `${hours}h ${minutes}m`;
}

// Check for @gumlings in user profile
let gumlingsActive = false;
let checkFields = [user.username, user.first_name, user.last_name];
for (let i = 0; i < checkFields.length; i++) {
  if (checkFields[i] && checkFields[i].toLowerCase().includes("@gumlings")) {
    gumlingsActive = true;
    break;
  }
}
let gumlingsStatus = gumlingsActive ? "✅ Active" : "❌ Inactive";

// Final message
let messageText = `
🏆 <b>Your Level:</b> ${currentLevel.name}

Add <b>@gumlings</b> to your name to boost rakeback by <b>+18%</b>
Boost: ${gumlingsStatus}

⬆️ <b>Next Level:</b> ${nextLevel.name}
Wager <b>$${toNext.toLocaleString()}</b> more to upgrade your level!
`;

// Inline buttons
let button = [
  [
    { text: "🎁 Claim Weekly 🎁", callback_data: "/weekly" },
    { text: "💰 Claim Monthly 💰", callback_data: "/monthly" }
  ],
  [
    { text: "⬅️ Back ⬅️", callback_data: "/option" }
  ]
];

// 🔹 Send or Edit fallback
if (request.message && request.message.message_id) {
  Api.editMessageText({
    message_id: request.message.message_id,
    chat_id: chat.chatid,
    text: messageText.trim(),
    parse_mode: "HTML",
    reply_markup: { inline_keyboard: button }
  });
} else {
  Api.sendMessage({
    chat_id: chat.chatid,
    text: messageText.trim(),
    parse_mode: "HTML",
    reply_markup: { inline_keyboard: button }
  });
}
