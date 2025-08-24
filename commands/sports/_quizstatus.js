/*CMD
  command: /quizstatus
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

// CMD: /quizstatus
if (!Bot.getProperty("quiz_active")) {
  return Bot.sendMessage("❌ No active quiz right now.");
}

let q = Bot.getProperty("quiz_question");
Bot.sendMessage(`*📢 Active Quiz:*\n\n*❓ ${q}*\n\n💸 Use /bet yes or /bet no to participate.`, { parse_mode: "Markdown" });
