/*CMD
  command: /crash_storemsgid
  help: 
  need_reply: false
  auto_retry_time: 
  folder: crash

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let game = Bot.getProperty("crash_" + user.telegramid);
if (!game) return;

game.liveMsgId = options.result.message_id;
Bot.setProperty("crash_" + user.telegramid, game, "json");

// Start the ticker with 1st tick immediately
Bot.run({
  command: "/crash_tick",
  options: { tick: 1 },
  run_after: 0.2
});
