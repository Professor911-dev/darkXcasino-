/*CMD
  command: /hlbot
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

// Command: /highlowbot

let balance = Libs.ResourcesLib.userRes("balance");
let rawParams = params ? params.trim() : "";
let parts = rawParams.split(" ");
if (parts.length < 2) return Bot.sendMessage("Usage: /highlowbot <amount> <high/low>");

let bet = parseFloat(parts[0]);
let guess = parts[1].toLowerCase();

if (isNaN(bet) || bet <= 0) return Bot.sendMessage("❌ Invalid bet amount.");
if (guess !== "high" && guess !== "low") return Bot.sendMessage("❌ Guess must be 'high' or 'low'.");
if (balance.value() < bet) return Bot.sendMessage("❌ Not enough balance.");

balance.remove(bet);

let botGuess = guess === "high" ? "low" : "high";
let number = Math.floor(Math.random() * 100) + 1;
let result = number >= 51 ? "high" : "low";

if (guess === result) {
  let win = +(bet * 1.8).toFixed(2);
  balance.add(win);
  Bot.sendMessage(`🎲 Number: ${number} (${result})\n✅ You won! +$${win}`);
} else {
  Bot.sendMessage(`🎲 Number: ${number} (${result})\n❌ You lost! -$${bet}`);
}
