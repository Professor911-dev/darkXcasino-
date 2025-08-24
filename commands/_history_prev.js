/*CMD
  command: /history_prev
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (request.data == "/history_prev") {
  let p = User.getProperty("history_page") || 0;
  if (p > 0) {
    User.setProperty("history_page", p - 1, "integer");
  }
  Bot.runCommand("/matches");   // yaha apne main history command ka naam likhna
}
