/*CMD
  command: /crash
  help: 
  need_reply: false
  auto_retry_time: 
  folder: crash

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let balance = Libs.ResourcesLib.userRes("balance");

let raw = params ? params.trim().split(" ") : [];
if (raw.length < 1) return Bot.sendMessage("Usage: /crash <amount>\nExample: /crash 0.5");

let bet = parseFloat(raw[0]);
if (isNaN(bet) || bet <= 0) return Bot.sendMessage("❌ Invalid bet amount.");

if (balance.value() < bet) return Bot.sendMessage("❌ Not enough balance.");

balance.remove(bet);

let crashAt = +(Math.random() * 8 + 1.5).toFixed(2); // Crash multiplier between 1.5x and 9.5x

let game = {
  time: Date.now(),
  bet: bet,
  crashAt: crashAt,
  liveMsgId: null
};

Bot.setProperty("crash_" + user.telegramid, game, "json");

Bot.sendInlineKeyboard(
  [[{ title: "💰 Cash Out", command: "/crash_cashout" }]],
  `🚀 Rocket Launching...\n\nMultiplier: 1.00x\nCrash Point: ???`,
  { on_result: "/crash_storemsgid" }
);
