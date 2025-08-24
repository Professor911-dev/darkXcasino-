/*CMD
  command: /monthly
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

// 📦 CMD: callback_data = /monthly <ownerId>

if (request && request.data && request.data.startsWith("/monthly")) {
  let parts = request.data.split(" ");
  let ownerFromBtn = parts[1];   // user who opened /bonus

  // ❌ Prevent others from using this button
  if (ownerFromBtn && user.telegramid.toString() !== ownerFromBtn) {
    return Api.answerCallbackQuery({
      callback_query_id: request.id,
      text: "Sorry, but you are not allowed to click other users button",
      show_alert: false
    });
  }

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

  let currentLevel = vipLevels[0];
  for (let i = 0; i < vipLevels.length; i++) {
    if (totalWagered >= vipLevels[i].wager) {
      currentLevel = vipLevels[i];
    }
  }

  let lastClaim = User.getProperty("lastMonthlyClaim");
  let now = Date.now();
  let cooldown = 30 * 24 * 60 * 60 * 1000;
  let canClaim = !lastClaim || (now - lastClaim > cooldown);

  // ⏳ Still on cooldown
  if (!canClaim) {
    let left = 30 - Math.floor((now - lastClaim) / (1000 * 60 * 60 * 24));
    return Api.answerCallbackQuery({
      callback_query_id: request.id,
      text: `⏳ You can claim your bonus in ${left} days.`,
      show_alert: false
    });
  }

  let percent = currentLevel.monthly;

  // ✅ Check @gumlings boost
  let gumlingsActive = false;
  let checkFields = [user.username, user.first_name, user.last_name];
  for (let i = 0; i < checkFields.length; i++) {
    if (checkFields[i] && checkFields[i].toLowerCase().includes("@DarkXCasino")) {
      gumlingsActive = true;
      break;
    }
  }

  if (gumlingsActive) {
    percent = parseFloat((percent * 1.18).toFixed(4));
  }

  let amount = parseFloat(((percent / 100) * totalWagered).toFixed(2));
  let text = "";

  if (amount > 0) {
    let balance = Libs.ResourcesLib.userRes("balance");
    balance.add(amount);
    User.setProperty("lastMonthlyClaim", now, "number");

    text = `💰 You have successfully claimed your <b>₹${amount.toLocaleString()}</b> monthly bonus!`;
  } else {
    text = "😕 You have not wagered enough yet to earn a monthly rakeback.";
  }

  Api.editMessageText({
    chat_id: chat.chatid,
    message_id: request.message.message_id,
    text: text,
    parse_mode: "HTML"
  });
}
