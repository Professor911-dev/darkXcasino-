/*CMD
  command: /monthlyy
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

// 🔹 Command: /bonus_monthly

// Agar koi aur user button click kare to lock ho jaye
if (request.data) {
  let parts = request.data.split(" ");
  let cmd = parts[0];
  let ownerId = parts[1];

  if (user.telegramid != ownerId) {
    Api.answerCallbackQuery({
      callback_query_id: request.id,
      text: "Sorry, you are not allowed to click other user's button",
      show_alert: false 
    });
    return;
  }
}

let ownerId = user.telegramid;   // jisne command likha
let totalWagered = Libs.ResourcesLib.userRes("totalWagered").value() || 0;

let vipLevels = [
  { name: "🚫 None",    wager: 0,         monthly: 0.10 },
  { name: "🥉 Bronze",  wager: 40000,     monthly: 0.50 },  // 50k * 0.8
  { name: "🥈 Silver",  wager: 200000,    monthly: 1.00 },  // 2.5L * 0.8
  { name: "🥇 Gold",    wager: 600000,    monthly: 1.50 },  // 7.5L * 0.8
  { name: "💠 Platinum",wager: 1600000,   monthly: 2.00 },  // 20L * 0.8
  { name: "💎 Diamond", wager: 4000000,   monthly: 3.00 },  // 50L * 0.8
  { name: "👑 Master",  wager: 8000000,   monthly: 4.00 },  // 1Cr * 0.8
  { name: "🔥 G.Master",wager: 16000000,  monthly: 5.00 },  // 2Cr * 0.8
  { name: "🌟 Elite",   wager: 32000000,  monthly: 6.00 },  // 4Cr * 0.8
  { name: "🪙 Legend",  wager: 60000000,  monthly: 7.00 },  // 7.5Cr * 0.8
  { name: "🚀 Omega",   wager: 80000000,  monthly: 8.00 }   // 10Cr * 0.8
];
// Determine current and next level
let currentLevel = vipLevels[0];
for (let lvl of vipLevels) {
  if (totalWagered >= lvl.wager) currentLevel = lvl;
}
let currentIndex = vipLevels.indexOf(currentLevel);
let nextLevel = vipLevels[Math.min(currentIndex + 1, vipLevels.length - 1)];
let toNext = Math.max(0, nextLevel.wager - totalWagered);

// Gumlings check
let gumlingsActive = false;
let checkFields = [user.username, user.first_name, user.last_name];
for (let field of checkFields) {
  if (field && field.toLowerCase().includes("@DarkXCasino")) {
    gumlingsActive = true;
    break;
  }
}
let gumlingsStatus = gumlingsActive ? "✅ Active" : "❌ Inactive";

// Lock/Unlock
let lastClaim = User.getProperty("lastMonthlyClaim");
let now = Date.now();
let cooldown = 30 * 24 * 60 * 60 * 1000;
let canClaim = !lastClaim || (now - lastClaim > cooldown);

let claimButtonText = canClaim ? "🎁 Claim Bonus" : "🔒 Claim Bonus 🔒";

// ✅ attach ownerId in callback
let claimCallbackData = `/monthly ${ownerId}`;
let backCallbackData = `/bonus ${ownerId}`;

// Final message
let messageText =
`🏆 *Your Level:* ${currentLevel.name}

Add @DarkXCasino to your name to boost rakeback by +18%
Boost: ${gumlingsStatus}

⬆️ *Next Level:* ${nextLevel.name}
Wager *₹${toNext.toLocaleString()}* more to upgrade your level!`;

// Buttons
let buttons = [
  [{ text: claimButtonText, callback_data: claimCallbackData }],
  [{ text: "🔙 Back", callback_data: backCallbackData }]
];

// Send
Api.editMessageText({
  chat_id: chat.chatid,
  message_id: request.message.message_id,
  text: messageText,
  parse_mode: "Markdown",
  reply_markup: { inline_keyboard: buttons }
});
