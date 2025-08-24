/*CMD
  command: /roul
  help: 
  need_reply: false
  auto_retry_time: 
  folder: dart

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// 🎯 Roulette Game with Sticker Results

// -- Sticker pack file IDs (0–36) from @roulete
const stickerPack = {
  0: "CAACAgIAAxkBAAEBquDmZKbcxv3G8QzcTnSJq2sQ2zK8OAACwagAAsM29CnX0qXEFr1vZz9kE",
  1: "CAACAgIAAxkBAAEBquKmZKbdi7y5PNUXNGj-eQ4UylY12wACxagAAsM29CnMpClg4MoyixkE",
  2: "CAACAgIAAxkBAAEBquMmZKbgoHgYdMIVXmmcMjP6N1oELAACxQkAAsM29CnRlp1tNjYV5hkE",
  // ... include all stickers up to 36
  36: "CAACAgIAAxkBAAEBqumQZKb7IbB6qM4Zc-..." // last file_id
};

// -- /roul command handler
let raw = params ? params.trim().split(" ") : [];
if (raw.length < 2) return Bot.sendMessage("🎰 Usage: /roul <amount> <red|black|even|odd|0-36>");

let bet = parseFloat(raw[0]);
let choice = raw[1].toLowerCase();
let balance = Libs.ResourcesLib.userRes("balance");

if (isNaN(bet) || bet < 0.01) return Bot.sendMessage("❌ Minimum bet is $0.01");
if (balance.value() < bet) return Bot.sendMessage("❌ Not enough balance!");

// Save session
User.setProperty("roul_bet", bet, "float");
User.setProperty("roul_choice", choice, "string");

// Show roulette UI
Api.sendPhoto({
  photo: "https://i.ibb.co/BJsvRc0/ef96c61cf0be.jpg",
  caption: `🎰 *Roulette Game*\n\n💵 Bet: *$${bet}*\n🎯 Choice: *${choice.toUpperCase()}*\n\nPress below to spin!`,
  parse_mode: "Markdown",
  reply_markup: { inline_keyboard: [[{ text: "🎰 Spin", callback_data: "roul_spin" }]] }
});
