/*CMD
  command: /crash_tick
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

let tick = options.tick || 1;
let game = Bot.getProperty("crash_" + user.telegramid);
if (!game) return;

let multiplier = +(1 + tick * 0.2).toFixed(2);

if (multiplier >= game.crashAt) {
  Api.editMessageText({
    chat_id: user.telegramid,
    message_id: game.liveMsgId,
    text: `💥 Crashed at ${game.crashAt}x!\nYou lost $${game.bet}`,
    parse_mode: "HTML"
  });
  Bot.setProperty("crash_" + user.telegramid, null, "json");
  return;
}

Api.editMessageText({
  chat_id: user.telegramid,
  message_id: game.liveMsgId,
  text: `🚀 Rocket Flying...\n\nMultiplier: ${multiplier}x\nCrash Point: ???`,
  parse_mode: "HTML",
  reply_markup: {
    inline_keyboard: [[{ text: "💰 Cash Out", callback_data: "/crash_cashout" }]]
  }
});

// Schedule next tick
Bot.run({
  command: "/crash_tick",
  options: { tick: tick + 1 },
  run_after: 0.2
});
