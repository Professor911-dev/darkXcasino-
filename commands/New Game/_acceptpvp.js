/*CMD
  command: /acceptpvp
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

// Command: /acceptpvp

let creatorId = params;
let match = Bot.getProperty("pvp_" + creatorId);
if (!match) return Bot.sendMessage("❌ Match not found or already played.");
if (creatorId == user.telegramid) return Bot.sendMessage("❌ You can't accept your own match.");

let balance = Libs.ResourcesLib.userRes("balance");
if (balance.value() < match.bet) return Bot.sendMessage("❌ Not enough balance to accept this match.");

balance.remove(match.bet);

let number = Math.floor(Math.random() * 100) + 1;
let result = number >= 51 ? "high" : "low";

let winnerId, loserId;
let winnerGuess;

if (match.guess === result) {
  winnerId = match.creator;
  loserId = user.telegramid;
  winnerGuess = match.guess;
} else {
  winnerId = user.telegramid;
  loserId = match.creator;
  winnerGuess = result === "high" ? "low" : "high";
}

let winnerRes = Libs.ResourcesLib.userRes("balance", { telegram_id: winnerId });
winnerRes.add(match.bet * 2);

Bot.sendMessage(`🎲 Number: ${number} (${result})\n\n✅ Winner: [${winnerId == user.telegramid ? user.first_name : "Opponent"}]\nAmount Won: $${(match.bet * 2).toFixed(2)}`);

Bot.setProperty("pvp_" + creatorId, null);
