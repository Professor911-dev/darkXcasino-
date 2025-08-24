/*CMD
  command: /dr
  help: 
  need_reply: false
  auto_retry_time: 
  folder: dart

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let balance = Libs.ResourcesLib.userRes("balance");
let minBet = 0.1;

// ✅ Dynamic max bet (default 20)
let fixedMaxBet = Bot.getProperty("dr_maxbet", 20);

let raw = params ? params.trim().split(" ") : [];

// 🔹 If only 1 param (amount) => default guess = odd
if (raw.length === 1) {
  raw = ["odd", raw[0]];
}

if (raw.length < 2) {
  return Api.sendMessage({
    text: `🎲 *Dice Roulette*\nUsage: /dr <choice> <amount>\n   or  /dr <amount> <choice>\n\n*Examples:*\n• /dr odd 1\n• /dr 1 odd\n• /dr even 2\n• /dr 2 even\n• /dr 1-3 3\n• /dr 4 high\n• /dr 100   (defaults to odd)\n\n*Minimum Bet: ₹${minBet}*\n*Maximum Bet: ₹${fixedMaxBet}*`,
    parse_mode: "Markdown",
    reply_to_message_id: request.message_id
  });
}

let first = raw[0].toLowerCase();
let second = raw[1].toLowerCase();

let guessInput, betInput;

// ✅ Helper: check if token looks like bet value
function isBetToken(val) {
  if (val === "all" || val === "half") return true;
  return !isNaN(parseFloat(val));
}

// ✅ Decide which is bet and which is guess
if (isBetToken(first) && !isBetToken(second)) {
  betInput = first;
  guessInput = second;
} else if (!isBetToken(first) && isBetToken(second)) {
  guessInput = first;
  betInput = second;
} else if (isBetToken(first) && isBetToken(second)) {
  // ✅ Both numbers → first = bet, second = guess
  betInput = first;
  guessInput = second;
} else {
  // fallback
  guessInput = first;
  betInput = second;
}

// ✅ Handle bet value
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
    text: `❌ Minimum bet is *₹${minBet.toFixed(2)}*`,
    parse_mode: "Markdown",
    reply_to_message_id: request.message_id
  });
}

if (bet > fixedMaxBet) {
  return Api.sendMessage({
    text: `❌ Max bet allowed is *₹${fixedMaxBet.toFixed(2)}*`,
    parse_mode: "Markdown",
    reply_to_message_id: request.message_id
  });
}

if (balance.value() < bet) {
  return Api.sendMessage({
    text: `❌ *Insufficient balance!*\n💰 Balance: ₹${balance.value().toFixed(2)}\n🎯 Bet: ₹${bet.toFixed(2)}`,
    parse_mode: "Markdown",
    reply_to_message_id: request.message_id
  });
}

// ✅ Parse guess
let guess = [];
if (guessInput === "odd") {
  guess = [1, 3, 5];
} else if (guessInput === "even") {
  guess = [2, 4, 6];
} else if (guessInput === "low") {
  guess = [1, 2, 3];
} else if (guessInput === "high") {
  guess = [4, 5, 6];
} else if (guessInput.includes("-")) {
  let parts = guessInput.split("-");
  let start = parseInt(parts[0]);
  let end = parseInt(parts[1]);
  if (isNaN(start) || isNaN(end) || start < 1 || end > 6 || start > end) {
    return Api.sendMessage({
      text: "❌ Invalid range. Use like `1-3`.",
      parse_mode: "Markdown",
      reply_to_message_id: request.message_id
    });
  }
  for (let i = start; i <= end; i++) guess.push(i);
} else if (guessInput.includes(",")) {
  let parts = guessInput.split(",");
  for (let p of parts) {
    let num = parseInt(p);
    if (isNaN(num) || num < 1 || num > 6) continue;
    if (!guess.includes(num)) guess.push(num);
  }
} else {
  let num = parseInt(guessInput);
  if (!isNaN(num) && num >= 1 && num <= 6) {
    guess = [num];
  } else {
    return Api.sendMessage({
      text: "❌ Invalid guess. Use odd, even, low, high, 1-3, 1,2,3 or a single number 1-6.",
      parse_mode: "Markdown",
      reply_to_message_id: request.message_id
    });
  }
}

// ❌ Reject if all numbers 1–6 are picked
if (guess.length === 6) {
  return Api.sendMessage({
    text: "❌ You can't choose all numbers.",
    parse_mode: "Markdown",
    reply_to_message_id: request.message_id
  });
}

if (guess.length === 0) {
  return Api.sendMessage({
    text: "❌ No valid numbers in your guess.",
    parse_mode: "Markdown",
    reply_to_message_id: request.message_id
  });
}

// ✅ Deduct balance & save
balance.remove(bet);
Libs.ResourcesLib.userRes("gamePlayed").add(1);
Libs.ResourcesLib.userRes("totalWagered").add(bet);
Libs.ResourcesLib.userRes("rakeback_" + user.telegramid).add(bet * 0.05);

User.setProperty("dr_game", {
  bet: bet,
  guess: guess,
  msg_id: request.message_id
});

// 🎲 Animate dice
Api.sendDice({
  emoji: "🎲",
  on_result: "/dr_result",
  reply_to_message_id: request.message_id
});
