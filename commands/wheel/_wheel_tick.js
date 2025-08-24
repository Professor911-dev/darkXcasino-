/*CMD
  command: /wheel_tick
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

let segments = game.segments;
let idx = options.index || 1;

// Cycle through segments like spinning wheel
let currentSegment = segments[idx % segments.length];

Api.editMessageText({
  chat_id: user.telegramid,
  message_id: game.liveMsgId,
  text: `🎡 Spinning the wheel...\n\n${currentSegment.emoji} ${currentSegment.title}`,
  parse_mode: "HTML"
});

// After 20 ticks stop spinning and show result
if (idx >= 20) {
  // Calculate payout
  let payout = +(game.bet * currentSegment.multiplier).toFixed(2);

  if (payout > 0) {
    let balance = Libs.ResourcesLib.userRes("balance");
    balance.add(payout);
  }

  Bot.setProperty("wheel_" + user.telegramid, null, "json");

  Api.editMessageText({
    chat_id: user.telegramid,
    message_id: game.liveMsgId,
    text: `🎉 Wheel Stopped!\n\nResult: ${currentSegment.emoji} ${currentSegment.title}\n` +
          `Bet: $${game.bet}\nMultiplier: ${currentSegment.multiplier}x\n` +
          (payout > 0 ? `💰 You won $${payout}!` : `❌ You lost your bet.`),
    parse_mode: "HTML"
  });

  return;
}

// Continue spinning with next tick
Bot.run({
  command: "/wheel_tick",
  options: { index: idx + 1 },
  run_after: 0.2
});
