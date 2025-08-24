/*CMD
  command: /crash_track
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

// Begin live animation
let tick = 0;
function animate() {
  let updated = Bot.getProperty("crash_" + user.telegramid);
  if (!updated) return; // game ended (cashout or crash)

  let seconds = tick / 5;  // increase 0.2x per second
  let multiplier = +(1 + seconds * 0.2).toFixed(2);

  if (multiplier >= updated.crashAt) {
    Api.editMessageText({
      chat_id: user.telegramid,
      message_id: updated.liveMsgId,
      text: `💥 Crashed at ${updated.crashAt}x!\nYou lost $${updated.bet}`,
      parse_mode: "HTML"
    });
    Bot.setProperty("crash_" + user.telegramid, null, "json");
    return;
  }

  Api.editMessageText({
    chat_id: user.telegramid,
    message_id: updated.liveMsgId,
    text: `🚀 Rocket Flying...\n\nMultiplier: ${multiplier}x\nCrash Point: ???`,
    parse_mode: "HTML",
    reply_markup: {
      inline_keyboard: [[{ text: "💰 Cash Out", callback_data: "/crash_cashout" }]]
    }
  });

  tick++;
  Bot.run({
    command: "/crash_tick",
    options: { tick: tick },
    run_after: 0.2
  });
}

animate();
