/*CMD
  command: /wheel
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

let balance = Libs.ResourcesLib.userRes("balance");
let raw = params ? params.trim().split(" ") : [];
if(raw.length < 1) return Bot.sendMessage("Usage: /wheel <amount>");

let bet = parseFloat(raw[0]);
if(isNaN(bet) || bet <= 0) return Bot.sendMessage("❌ Invalid bet amount.");
if(balance.value() < bet) return Bot.sendMessage("❌ Not enough balance.");

balance.remove(bet);

const wheelSegments = [
  { multiplier: 0, title: "Lose", emoji: "❌" },
  { multiplier: 0.5, title: "Half Win", emoji: "🟠" },
  { multiplier: 1, title: "Break Even", emoji: "🟡" },
  { multiplier: 2, title: "Double Win", emoji: "🟢" },
  { multiplier: 5, title: "Big Win", emoji: "🎉" }
];

// Save bet and game state
let game = {
  bet: bet,
  spinIndex: 0,
  segments: wheelSegments,
  userId: user.telegramid
};
Bot.setProperty("wheel_" + user.telegramid, game, "json");

// Send spinning message and save message_id for editing
Bot.sendInlineKeyboard(
  [[]], // no buttons for now
  `🎡 Spinning the wheel...\n\n${wheelSegments[0].emoji} ${wheelSegments[0].title}`,
  { on_result: "/wheel_spin" }
);
