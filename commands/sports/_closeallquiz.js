/*CMD
  command: /closeallquiz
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

// CMD: /closeallquiz
// Usage: /closeallquiz

if (user.telegramid !== 5075000706) {
  return Bot.sendMessage("❌ Access Denied.");
}

let quizCount = Bot.getProperty("quiz_count", 0);
if (quizCount === 0) {
  return Bot.sendMessage("ℹ️ Koi quiz nahi mila close karne ke liye.");
}

// Loop through all quizzes and delete them
for (let i = 1; i <= quizCount; i++) {
  Bot.setProperty("quiz_" + i, undefined);
}

// Reset the quiz count
Bot.setProperty("quiz_count", 0, "integer");

Bot.sendMessage("✅ Saare quizzes close kar diye gaye hain successfully!");
