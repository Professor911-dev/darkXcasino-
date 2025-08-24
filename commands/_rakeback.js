/*CMD
  command: /rakeback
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

// Command: /rakeback

let rakebackKey = "rakeback_" + user.telegramid;
let rakebackRes = Libs.ResourcesLib.userRes(rakebackKey);
let rakebackAmount = rakebackRes.value();

let lastClaimTimeKey = "rakeback_time_" + user.telegramid;
let lastClaimTime = Bot.getProperty(lastClaimTimeKey, 0);
let now = new Date().getTime();
let cooldown = 24 * 60 * 60 * 1000;

// VIP Levels
let vipLevels = [
  { name: "🚫 None",        requiredWager: 0,        rakeback24h: 0.02 },
  { name: "🥉 Bronze",      requiredWager: 40000,    rakeback24h: 0.10 },  // 50k * 0.8
  { name: "🥈 Silver",      requiredWager: 200000,   rakeback24h: 0.20 },  // 2.5L * 0.8
  { name: "🥇 Gold",        requiredWager: 600000,   rakeback24h: 0.30 },  // 7.5L * 0.8
  { name: "💠 Platinum",    requiredWager: 1600000,  rakeback24h: 0.40 },  // 20L * 0.8
  { name: "💎 Diamond",     requiredWager: 4000000,  rakeback24h: 0.50 },  // 50L * 0.8
  { name: "👑 Master",      requiredWager: 8000000,  rakeback24h: 0.60 },  // 1Cr * 0.8
  { name: "🔥 Grandmaster", requiredWager: 16000000, rakeback24h: 0.70 },  // 2Cr * 0.8
  { name: "🌟 Elite",       requiredWager: 32000000, rakeback24h: 0.80 },  // 4Cr * 0.8
  { name: "🪙 Legend",      requiredWager: 60000000, rakeback24h: 0.90 },  // 7.5Cr * 0.8
  { name: "🚀 Omega",       requiredWager: 80000000, rakeback24h: 1.00 }   // 10Cr * 0.8
];

let totalWager = Libs.ResourcesLib.userRes("totalWagered").value();
let userVipLevel = vipLevels[0];
for (let i = vipLevels.length - 1; i >= 0; i--) {
  if (totalWager >= vipLevels[i].requiredWager) {
    userVipLevel = vipLevels[i];
    break;
  }
}

let userRakebackPercent = userVipLevel.rakeback24h;
let dynamicRakeback = rakebackAmount * userRakebackPercent;

// Check if rakeback available
if (rakebackAmount <= 0) {
  return Api.sendMessage({
    text: "🚫 You currently have *no rakeback* to claim.",
    parse_mode: "Markdown"
  });
}

// Cooldown check
let timePassed = now - lastClaimTime;
if (timePassed < cooldown) {
  let timeLeft = cooldown - timePassed;
  let hours = Math.floor(timeLeft / (1000 * 60 * 60));
  let minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));

  return Api.sendMessage({
    text:
`⏳ *You can claim again in ${hours}h ${minutes}m*

🏆 *Your VIP:* ${userVipLevel.name}
🎁 *24H Rate:* ${(userRakebackPercent * 100).toFixed(0)}%`,
    parse_mode: "Markdown"
  });
}

// Send clean rakeback claim prompt
Api.sendMessage({
  text:
`🎁 *Claim 24H Rakeback Bonus*

Amount: *₹${dynamicRakeback.toFixed(2)}*
VIP: *${userVipLevel.name}*

Tap below to instantly claim your bonus to your balance.`,
  parse_mode: "Markdown",
  reply_to_message_id: request.message_id,
  reply_markup: {
    inline_keyboard: [
      [
        { text: `💵 Claim ₹${dynamicRakeback.toFixed(2)}`, callback_data: `/claim_rakeback ${user.telegramid} ${dynamicRakeback}` }
      ]
    ]
  }
});
