/*CMD
  command: /badge
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/** COMMAND: /badge */

let vipLevels = [
  { name: "🚫", requiredWager: 0 },
  { name: "🥉", requiredWager: 40000 },
  { name: "🥈", requiredWager: 200000 },
  { name: "🥇", requiredWager: 600000 },
  { name: "💠", requiredWager: 1600000 },
  { name: "💎", requiredWager: 4000000 },
  { name: "👑", requiredWager: 8000000 },
  { name: "🔥", requiredWager: 16000000 },
  { name: "🌟", requiredWager: 32000000 },
  { name: "🪙", requiredWager: 60000000 },
  { name: "🚀", requiredWager: 80000000 }
];

// 🔹 User ka total wager nikal
let totalWagered = Libs.ResourcesLib.userRes("totalWagered").value();

// 🔹 Current level find karo
let currentLevelIndex = 0;
for (let i = 0; i < vipLevels.length; i++) {
  if (totalWagered >= vipLevels[i].requiredWager) {
    currentLevelIndex = i;
  } else {
    break;
  }
}
let currentLevel = vipLevels[currentLevelIndex];

// 🔹 Sirf badge bhejna
Api.sendMessage({
  chat_id: chat.chatid,
  text: `🎖<b>Your Badge:</b> <b>${currentLevel.name}</b>`,
  parse_mode: "HTML",
  reply_to_message_id: request.message_id
});
