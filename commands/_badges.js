/*CMD
  command: /badges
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

// 🔹 VIP Badges List
let vipBadges = [
  "🚫 None",
  "🥉 Bronze",
  "🥈 Silver",
  "🥇 Gold",
  "💠 Platinum",
  "💎 Diamond",
  "👑 Master",
  "🔥 Grandmaster",
  "🌟 Elite",
  "🪙 Legend",
  "🚀 Omega"
];

/** COMMAND: /badges */
Api.sendMessage({
  chat_id: chat.chatid,
  text: `🎖 All VIP Badges:\n\n${vipBadges.join("\n")}`,
  parse_mode: "HTML",
  reply_to_message_id: request.message_id
});
