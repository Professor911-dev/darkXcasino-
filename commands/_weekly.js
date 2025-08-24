/*CMD
  command: /weekly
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

// 📦 CMD: callback_data = /weekly <ownerId>

if (request && request.data && request.data.startsWith("/weekly")) {
  let parts = request.data.split(" ");
  let ownerFromBtn = parts[1];   // jisne /bonus open kiya tha

  // ❌ Agar dusra banda click kare
  if (ownerFromBtn && user.telegramid.toString() !== ownerFromBtn) {
    return Api.answerCallbackQuery({
      callback_query_id: request.id,
      text: "Sorry, but you are not allowed to click other users button",
      show_alert: false 
    });
  }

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

  let currentLevel = vipLevels[0];
  for (let i = 0; i < vipLevels.length; i++) {
    if (totalWagered >= vipLevels[i].wager) {
      currentLevel = vipLevels[i];
    }
  }

  let lastClaim = User.getProperty("lastWeeklyClaim");
  let now = Date.now();
  let cooldown = 7 * 24 * 60 * 60 * 1000;
  let canClaim = !lastClaim || (now - lastClaim > cooldown);

  // ⏳ If cooldown not over
  if (!canClaim) {
    let left = 7 - Math.floor((now - lastClaim) / (1000 * 60 * 60 * 24));
    Api.answerCallbackQuery({
      callback_query_id: request.id,
      text: `⏳ You can claim bonus in ${left} days.`,
      show_alert: false
    });
    return;
  }

  let percent = currentLevel.weekly;

  // 🧠 Check if "@gumlings" is present in user's display
  let gumlingsActive = false;
  let checkFields = [user.username, user.first_name, user.last_name];
  for (let i = 0; i < checkFields.length; i++) {
    if (checkFields[i] && checkFields[i].toLowerCase().includes("@DarkXCasino")) {
      gumlingsActive = true;
      break;
    }
  }

  // 🧮 Calculate reward
  if (gumlingsActive) {
    percent = parseFloat((percent * 1.18).toFixed(4)); // +18% bonus
  }

  let amount = parseFloat(((percent / 100) * totalWagered).toFixed(2));
  let text = "";

  if (amount > 0) {
    let balance = Libs.ResourcesLib.userRes("balance");
    balance.add(amount);
    User.setProperty("lastWeeklyClaim", now, "number");

    // ✅ Clean success message
    text = `💰 You have successfully claimed your *₹${amount}* bonus!`;
  } else {
    // 😕 Not eligible
    text = "😕 You have not wagered enough yet to earn weekly rakeback.";
  }

  // Send final message
  Api.editMessageText({
    chat_id: chat.chatid,
    message_id: request.message.message_id,
    text: text,
    parse_mode: "Markdown"
  });
}
