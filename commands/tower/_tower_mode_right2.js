/*CMD
  command: /tower_mode_right2
  help: 
  need_reply: false
  auto_retry_time: 
  folder: tower

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let current = User.getProperty("tower_mode") || "Medium";
let next = current === "Easy" ? "Medium" : current === "Medium" ? "Hard" : "Easy";
User.setProperty("tower_mode", next);

Bot.runCommand("start_tower_game");
