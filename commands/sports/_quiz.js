/*CMD
  command: /quiz
  help: 
  need_reply: false
  auto_retry_time: 
  folder: sports

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// CMD: /quiz
// Usage: /quiz Question Text | Option1, Option2, Option3 | time=15m | odds=1.8

if (user.telegramid !== 5075000706) {
  return Bot.sendMessage("❌ Access Denied.");
}

if (!params || !params.includes("|")) {
  return Bot.sendMessage("❗ Usage:\n/quiz Question Text | Option1, Option2, Option3 | time=15m | odds=1.8");
}

// Split by | first, minimum 2 parts (question and options)
let parts = params.split("|").map(p => p.trim());

let question = parts[0];
let optionsPart = parts[1];
if (!question || !optionsPart) {
  return Bot.sendMessage("❗ Usage:\n/quiz Question Text | Option1, Option2, Option3 | time=15m | odds=1.8");
}

let options = optionsPart.split(",").map(o => o.trim());
if (options.length < 2) {
  return Bot.sendMessage("❌ At least 2 options required.");
}

// Defaults
let time = "";   // Empty if not provided
let odds = 1.8;  // Default odds

// Parse optional parameters if given
for (let i = 2; i < parts.length; i++) {
  let param = parts[i].toLowerCase();
  if (param.startsWith("time=")) {
    time = parts[i].substring(5).trim();
  } else if (param.startsWith("odds=")) {
    let val = parseFloat(parts[i].substring(5));
    if (!isNaN(val) && val > 0) odds = val;
  }
}

let quizCount = Bot.getProperty("quiz_count", 0);
quizCount++;

Bot.setProperty("quiz_" + quizCount, {
  question: question,
  options: options,
  time: time,
  odds: odds
}, "json");

Bot.setProperty("quiz_count", quizCount, "integer");

let msg = `✅ *Quiz Created Successfully!*\n\n*Quiz ID:* ${quizCount}\n*Question:* ${question}\n*Options:* ${options.join(", ")}`;
if(time) msg += `\n⏰ Time: ${time}`;
msg += `\n🎲 Odds: ${odds}x`;

Bot.sendMessage(msg, { parse_mode: "Markdown" });
