/*CMD
  command: /rocket
  help: 
  need_reply: false
  auto_retry_time: 
  folder: paper

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

kfunction escapeMarkdown(text) {
  return text.replace(/[_*[\]()~>#+\-=|{}.!]/g, "\\$&");
}

let balance = Libs.ResourcesLib.userRes("balance");
let houseBalance = Libs.ResourcesLib.anotherChatRes("house_balance", "global");
let minBet = 0.5;
let rawParams = params ? params.trim() : "";
let userName = escapeMarkdown(user.first_name || user.username || "Player");
let alertChannel = Bot.getProp("alertChannel");

if (!rawParams) {
  return Api.sendMessage({
    chat_id: chat.chatid,
    text:
`🚀 *Rocket Game*

To play, use:
/rocket <amount>

Examples:
/rocket 5.50
/rocket half
/rocket all

🎲 Multipliers: 0x, 0.20x, 0.30x, 1x, 2x`,
    parse_mode: "Markdown",
    reply_to_message_id: request.message_id
  });
}

let betInput = rawParams.toLowerCase();
let bet = 0;

if (betInput === "half") {
  bet = balance.value() / 2;
} else if (betInput === "all") {
  bet = balance.value();
} else {
  bet = parseFloat(betInput);
}

if (isNaN(bet) || bet < minBet) {
  return Api.sendMessage({
    text: `❌ Minimum bet is ${minBet.toFixed(2)} USDT`,
    parse_mode: "HTML",
    reply_to_message_id: request.message_id
  });
}

if (balance.value() < bet) {
  return Api.sendMessage({
    text: `❌ <b>Not enough balance</b>\n\nYour balance: ${balance.value().toFixed(2)} USDT\nBet: ${bet.toFixed(2)} USDT`,
    parse_mode: "HTML",
    reply_to_message_id: request.message_id
  });
}

// ✅ Deduct bet
balance.remove(bet);

// 🔹 VIP rakeback
let totalWagered = Libs.ResourcesLib.userRes("totalWagered").value();
let vipLevels = [
  { name: "🚫 None", requiredWager: 0, perks: { rakeback24h: 0.02 } },
  { name: "🥉 Bronze", requiredWager: 500, perks: { rakeback24h: 0.10 } },
  { name: "🥈 Silver", requiredWager: 2500, perks: { rakeback24h: 0.20 } },
  { name: "🥇 Gold", requiredWager: 7500, perks: { rakeback24h: 0.30 } },
  { name: "💠 Platinum", requiredWager: 20000, perks: { rakeback24h: 0.40 } },
  { name: "💎 Diamond", requiredWager: 50000, perks: { rakeback24h: 0.50 } },
  { name: "👑 Master", requiredWager: 100000, perks: { rakeback24h: 0.60 } },
  { name: "🔥 Grandmaster", requiredWager: 200000, perks: { rakeback24h: 0.70 } },
  { name: "🌟 Elite", requiredWager: 400000, perks: { rakeback24h: 0.80 } },
  { name: "🪙 Legend", requiredWager: 750000, perks: { rakeback24h: 0.90 } },
  { name: "🚀 Omega", requiredWager: 1000000, perks: { rakeback24h: 1.00 } }
];

let currentVip = vipLevels[0];
for (let i = vipLevels.length - 1; i >= 0; i--) {
  if (totalWagered >= vipLevels[i].requiredWager) {
    currentVip = vipLevels[i];
    break;
  }
}
let rakePercent = currentVip.perks.rakeback24h;
let rakebackKey = "rakeback_" + user.telegramid;
let rakebackRes = Libs.ResourcesLib.userRes(rakebackKey);
let rakeback = +(bet * rakePercent).toFixed(2);
rakebackRes.add(rakeback);

// 🔹 Stats
let gamesPlayed = Libs.ResourcesLib.anotherUserRes("gamePlayed", user.telegramid);
let gameWin = Libs.ResourcesLib.anotherUserRes("gameWin", user.telegramid);
let totalWager = Libs.ResourcesLib.anotherUserRes("totalWagered", user.telegramid);
let totalWon = Libs.ResourcesLib.anotherUserRes("totalWon", user.telegramid);

gamesPlayed.add(1);
totalWager.add(bet);

// 🔹 Result calculation
let winChance = 60;
let randomPercent = Math.floor(Math.random() * 100) + 1;
let gameHistoryKey = "game_history_" + user.telegramid;
let history = Bot.getProperty(gameHistoryKey, []) || [];

if (randomPercent <= winChance) {
  let multipliers = [0, 0.20, 0.30, 1, 2];
  let multiplier = multipliers[Math.floor(Math.random() * multipliers.length)];
  let payout = +(bet * multiplier).toFixed(2);

  let resultText;
  if (multiplier === 0) {
    houseBalance.add(bet);
    resultText = `😔 Better luck next time, <b>${userName}</b>!\n\nYou lost with a multiplier of <b>0x</b>.\n\nBet: <b>$${bet.toFixed(2)}</b>\nPayout: <b>$0.00</b>`;
  } else {
    balance.add(payout);
    gameWin.add(1);
    totalWon.add(payout);
    houseBalance.remove(payout);

    resultText = `🎉 Congratulations, <b>${userName}</b>!\n\nYou won with a multiplier of <b>${multiplier}x</b>!\n\nBet: <b>$${bet.toFixed(2)}</b>\nPayout: <b>$${payout.toFixed(2)}</b>`;

    if (alertChannel) {
      Api.sendMessage({
        chat_id: alertChannel,
        text: `🏆 <b>${userName}</b> just won <b>$${payout.toFixed(2)}</b> in 🚀 Rocket!`,
        parse_mode: "HTML"
      });
    }
  }

  history.push({
    game: "Rocket",
    bet: bet,
    result: multiplier === 0 ? "Loss" : "Win",
    multiplier: multiplier,
    winnings: payout,
    date: new Date().toISOString().split("T")[0]
  });
  Bot.setProperty(gameHistoryKey, history, "json");

  return Api.sendMessage({
    chat_id: chat.chatid,
    text: resultText,
    parse_mode: "HTML",
    reply_to_message_id: request.message_id
  });
} else {
  houseBalance.add(bet);
  history.push({
    game: "Rocket",
    bet: bet,
    result: "Loss",
    multiplier: 0,
    winnings: 0,
    date: new Date().toISOString().split("T")[0]
  });
  Bot.setProperty(gameHistoryKey, history, "json");

  return Api.sendMessage({
    chat_id: chat.chatid,
    text:
`😔 Better luck next time, <b>${userName}</b>!\n\nYou lost with a multiplier of <b>0x</b>.\n\nBet: <b>$${bet.toFixed(2)}</b> \nPayout: <b>$0.00</b>`,
    parse_mode: "HTML",
    reply_to_message_id: request.message_id
  });
}
