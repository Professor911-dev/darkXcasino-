/*CMD
  command: /rb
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

// Check if rakeback is available
if (rakebackAmount <= 0) {
  return Api.sendMessage({
    chat_id: chat.chatid,
    text: "🚫 You currently have *no rakeback* to claim.",
    parse_mode: "Markdown",
    reply_to_message_id: request.message_id
  });
}

// Calculate VIP level rakeback percentage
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

// Fetch user's total wager
let totalWager = Bot.getProperty("total_wager_" + user.telegramid, 0);

// Find highest VIP level user qualifies for
let userVipLevel = vipLevels[0]; // Default to first level
for (let i = vipLevels.length - 1; i >= 0; i--) {
  if (totalWager >= vipLevels[i].wager) {
    userVipLevel = vipLevels[i];
    break;
  }
}

let userRakebackPercent = userVipLevel.rakeback24h;

// Calculate dynamic rakeback based on VIP
let dynamicRakeback = rakebackAmount * userRakebackPercent;

// Cooldown timer
let timePassed = now - lastClaimTime;
let hours = 0;
let minutes = 0;
let seconds = 0;

if (timePassed < cooldown) {
  let timeLeft = cooldown - timePassed;
  hours = Math.floor(timeLeft / (1000 * 60 * 60));
  minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
  seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
} else {
  hours = 24;
  minutes = 0;
  seconds = 0;
}

// Prepare Buttons
let buttons = [
  [
    {
      text: `💵 Claim ₹${dynamicRakeback.toFixed(2)}`,
      callback_data: `/claim_rakeback ${user.telegramid} ${dynamicRakeback}`
    }
  ],
  [
    {
      text: "🔙 Back",
      callback_data: "/option"
    }
  ]
];

// Send or Edit Message
if (request.message && request.message.message_id) {
  Api.editMessageText({
    chat_id: chat.chatid,
    message_id: request.message.message_id,
    text:
      "🎁 *Your 24H Rakeback* 🎁\n\n" +
      `🏆 *VIP Level:* ${userVipLevel.name}\n` +
      `⏳ *Claim within:* ${hours}h ${minutes}m ${seconds}s\n\n` +
      "💸 Click the button below to claim your bonus!",
    parse_mode: "Markdown",
    reply_markup: { inline_keyboard: buttons }
  });
} else {
  Api.sendMessage({
    chat_id: chat.chatid,
    text:
      "🎁 *Your 24H Rakeback* 🎁\n\n" +
      `🏆 *VIP Level:* ${userVipLevel.name}\n` +
      `⏳ *Claim within:* ${hours}h ${minutes}m ${seconds}s\n\n` +
      "💸 Click the button below to claim your bonus!",
    parse_mode: "Markdown",
    reply_markup: { inline_keyboard: buttons }
  });
}
