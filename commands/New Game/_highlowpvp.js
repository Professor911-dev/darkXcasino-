/*CMD
  command: /highlowpvp
  help: 
  need_reply: false
  auto_retry_time: 
  folder: New Game

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// Command: /highlowpvp

let balance = Libs.ResourcesLib.userRes("balance");
let rawParams = params ? params.trim() : "";
let parts = rawParams.split(" ");
if (parts.length < 2) return Bot.sendMessage("Usage: /highlowpvp <amount> <high/low>");

let bet = parseFloat(parts[0]);
let guess = parts[1].toLowerCase();

if (isNaN(bet) || bet <= 0) return Bot.sendMessage("❌ Invalid bet amount.");
if (guess !== "high" && guess !== "low") return Bot.sendMessage("❌ Guess must be 'high' or 'low'.");
if (balance.value() < bet) return Bot.sendMessage("❌ Not enough balance.");

balance.remove(bet);

Bot.setProperty("pvp_" + user.telegramid, {
  creator: user.telegramid,
  guess: guess,
  bet: bet
}, "json");

Bot.sendInlineKeyboard(
  [[{ title: "Accept Match", command: "/acceptpvp " + user.telegramid }]],
  `🎮 PVP Match Created!\n\nPlayer: @${user.username || user.first_name}\nGuess: ${guess}\nBet: $${bet.toFixed(2)}\n\nWaiting for another player to join...`
);
