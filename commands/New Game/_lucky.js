/*CMD
  command: /lucky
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

// Start of /lucky command handler

let rawText = message.text ? message.text.trim() : "";

// Debug: check rawText content
Bot.sendMessage("Debug: rawText = `" + rawText + "`");

let parts = rawText.split(/\s+/);

// Debug: check parts array
Bot.sendMessage("Debug: parts = " + JSON.stringify(parts));

if (parts.length < 2) {
  return Bot.sendMessage("❌ Use like this: `/lucky 10`", { parse_mode: "Markdown" });
}

let command = parts[0].split("@")[0];
if (command !== "/lucky") {
  return Bot.sendMessage("❌ Use like this: `/lucky 10`", { parse_mode: "Markdown" });
}

let amount = parseFloat(parts[1]);
if (isNaN(amount) || amount <= 0) {
  return Bot.sendMessage("❌ Invalid amount.");
}

let balance = Libs.ResourcesLib.userRes("balance");
if (balance.value() < amount) {
  return Bot.sendMessage("❌ Not enough balance.");
}

// Optionally deduct amount now or later
// balance.remove(amount);

Bot.setProperty("lucky_" + user.telegramid, {
  bet: amount,
  step: 1,
  correctPath: Math.floor(Math.random() * 5) + 1
}, "json");

Bot.sendInlineKeyboard(
  [
    [{ title: "Ladder 1", command: "/ladder 1" }, { title: "Ladder 2", command: "/ladder 2" }],
    [{ title: "Ladder 3", command: "/ladder 3" }, { title: "Ladder 4", command: "/ladder 4" }],
    [{ title: "Ladder 5", command: "/ladder 5" }]
  ],
  `Choose your ladder wisely!\nIf correct, you win 1.9x of $${amount.toFixed(2)}`
);

// End of /lucky command handler
