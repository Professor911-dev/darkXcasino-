/*CMD
  command: /tower_mode_left1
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
let next = current === "Easy" ? "Hard" : current === "Medium" ? "Easy" : "Medium";
User.setProperty("tower_mode", next);

Bot.runCommand("start_tower_game ");
