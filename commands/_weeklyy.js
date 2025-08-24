/*CMD
  command: /weeklyy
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

let ownerId = user.telegramid;   // jisne command likha

let totalWagered = Libs.ResourcesLib.userRes("totalWagered").value() || 0;

let vipLevels = [
  { name: "🚫 None",    wager: 0,       weekly: 0.05 },
  { name: "🥉 Bronze",  wager: 40000,   weekly: 0.25 },
  { name: "🥈 Silver",  wager: 200000,  weekly: 0.50 },
  { name: "🥇 Gold",    wager: 600000,  weekly: 0.75 },
  { name: "💠 Platinum",wager: 1600000, weekly: 1.00 },
  { name: "💎 Diamond", wager: 4000000, weekly: 1.50 },
  { name: "👑 Master",  wager: 8000000, weekly: 2.00 },
  { name: "🔥 G.Master",wager: 16000000,weekly: 2.50 },
  { name: "🌟 Elite",   wager: 32000000,weekly: 3.00 },
  { name: "🪙 Legend",  wager: 60000000,weekly: 3.50 },
  { name: "🚀 Omega",   wager: 80000000,weekly: 4.00 }
];

// Agar callback me aaya hai (matlab koi button click hua hai)
if (request.data) {
  let parts = request.data.split(" ");
  let cmd = parts[0];
  let ownerFromBtn = parts[1];

  // Agar dusra banda button dabata hai
  if (ownerFromBtn && user.telegramid.toString() !== ownerFromBtn) {
    return Api.answerCallbackQuery({
      callback_query_id: request.id,
      text: "Sorry, but you are not allowed to click other users button",
      show_alert: false 
    });
  }
}

// Determine current and next level
let currentLevel = vipLevels[0];
for (let lvl of vipLevels) {
  if (totalWagered >= lvl.wager) currentLevel = lvl;
}
let currentIndex = vipLevels.indexOf(currentLevel);
let nextLevel = vipLevels[Math.min(currentIndex + 1, vipLevels.length - 1)];
let toNext = Math.max(0, nextLevel.wager - totalWagered);

// Check for @gumlings boost
let gumlingsActive = false;
let checkFields = [user.username, user.first_name, user.last_name];
for (let field of checkFields) {
  if (field && field.toLowerCase().includes("@DarkXCasino")) {
    gumlingsActive = true;
    break;
  }
}
let gumlingsStatus = gumlingsActive ? "✅ Active" : "❌ Inactive";

// Lock/Unlock logic for button
let lastClaim = User.getProperty("lastWeeklyClaim");
let now = Date.now();
let cooldown = 7 * 24 * 60 * 60 * 1000;
let canClaim = !lastClaim || (now - lastClaim > cooldown);

let claimButtonText = canClaim ? "🎁 Claim Bonus" : "🔒 Claim Bonus 🔒";

// ✅ attach ownerId in callback
let claimCallbackData = `/weekly ${ownerId}`;
let backCallbackData = `/bonus ${ownerId}`;

// Final message
let messageText =
`🏆 *Your Level:* ${currentLevel.name}

Add @DarkXCasino to your name to boost rakeback by +18%
Boost: ${gumlingsStatus}

⬆️ *Next Level:* ${nextLevel.name}
Wager *₹${toNext.toLocaleString()}* more to upgrade your level!`;

// Inline buttons
let buttons = [
  [{ text: claimButtonText, callback_data: claimCallbackData }],
  [{ text: "🔙 Back", callback_data: backCallbackData }]
];

// Send edit cleanly
Api.editMessageText({
  chat_id: chat.chatid,
  message_id: request.message.message_id,
  text: messageText,
  parse_mode: "Markdown",
  reply_markup: { inline_keyboard: buttons }
});
