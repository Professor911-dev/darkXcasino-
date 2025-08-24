/*CMD
  command: /crash_cashout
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

let balance = Libs.ResourcesLib.userRes("balance");
let game = Bot.getProperty("crash_" + user.telegramid);
if (!game) return Bot.sendMessage("❌ No active crash game found.");

let elapsed = (Date.now() - game.time) / 1000;
let multiplier = +(1 + elapsed * 0.2).toFixed(2);

if (multiplier >= game.crashAt) {
  Bot.setProperty("crash_" + user.telegramid, null, "json");
  return Bot.sendMessage(`💥 Crashed at ${game.crashAt}x!\n❌ You didn't cash out in time.\nLost: $${game.bet}`);
}

let payout = +(game.bet * multiplier).toFixed(2);
balance.add(payout);

Bot.setProperty("crash_" + user.telegramid, null, "json");

Bot.sendMessage(`✅ You cashed out at ${multiplier}x!\n💰 Profit: $${(payout - game.bet).toFixed(2)}`);
