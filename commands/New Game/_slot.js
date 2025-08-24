/*CMD
  command: /slot
  help: 
  need_reply: false
  auto_retry_time: 
  folder: New Game

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// === Part 1: /slot command handler ===
if (command == "slot") {
  if (!params) return Bot.sendMessage("Please enter bet amount. Usage: /slot 1");

  let balance = Libs.ResourcesLib.userRes("balance");
  let bet = parseFloat(params);

  if (isNaN(bet) || bet <= 0) return Bot.sendMessage("Enter a valid bet amount.");
  if (balance.value() < bet) return Bot.sendMessage(`❌ Not enough balance.\nYour balance: $${balance.value().toFixed(2)}`);

  balance.remove(bet);

  Bot.sendMessage("Send me 🎰 emoji to spin the slot machine!");

  Bot.setProperty("slot_bet_" + user.telegramid, bet, "integer");
  Bot.setProperty("slot_waiting_" + user.telegramid, true, "boolean");
  return;
}

// === Part 2: Emoji handler for spinning ===
// This part must be at the very top of your main script to catch all messages
let waiting = Bot.getProperty("slot_waiting_" + user.telegramid);

if (waiting) {
  if (message == "🎰") {
    let bet = Bot.getProperty("slot_bet_" + user.telegramid);
    if (!bet) return;

    // 50% chance win
    let win = Math.random() < 0.5;

    if (win) {
      let winAmount = +(bet * 2).toFixed(2);
      Libs.ResourcesLib.userRes("balance").add(winAmount);
      Bot.sendMessage(`🎉 You won! You get $${winAmount}`);
    } else {
      Bot.sendMessage("😞 You lost! Better luck next time.");
    }

    Bot.setProperty("slot_bet_" + user.telegramid, null, "integer");
    Bot.setProperty("slot_waiting_" + user.telegramid, false, "boolean");

  } else {
    Bot.sendMessage("Please send 🎰 emoji to spin.");
  }
  // Stop further processing since we handled this message
  return;
}
