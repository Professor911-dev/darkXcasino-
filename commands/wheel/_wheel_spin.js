/*CMD
  command: /wheel_spin
  help: 
  need_reply: false
  auto_retry_time: 
  folder: wheel

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let game = Bot.getProperty("wheel_" + user.telegramid);
if (!game) return;

game.liveMsgId = options.result.message_id;
Bot.setProperty("wheel_" + user.telegramid, game, "json");

// Start spinning with first tick
Bot.run({
  command: "/wheel_tick",
  options: { index: 1 },
  run_after: 0.2
});
