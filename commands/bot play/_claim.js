/*CMD
  command: /claim
  help: 
  need_reply: false
  auto_retry_time: 
  folder: bot play

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// Allow only in bot's DM (private chat)
if (request.chat && request.chat.type !== "private") {
  Api.sendMessage({
    text: "❌ You can only claim bonuses in the bot's private chat!",
    parse_mode: "html",
    reply_to_message_id: request.message?.message_id || request.message_id
  });
  return;
}

let text = message;
if (!text) {
  Api.sendMessage({
    text: "Usage: /claim bonus code",
    parse_mode: "html"
  });
  return;
}

let parts = text.trim().split(" ");
if (parts.length < 2) {
  Api.sendMessage({
    text: "Usage: /claim bonus code",
    parse_mode: "html"
  });
  return;
}

let code = parts[1].toUpperCase();
let promoDataRaw = Bot.getProperty("promoCode_" + code);

if (!promoDataRaw) {
  Api.sendMessage({
    text: "Bonus not found...",
    parse_mode: "html"
  });
  return;
}

let promoData = JSON.parse(promoDataRaw);
let userID = user.telegramid;
let claimedKey = "claimed_" + code + "_" + userID;

// ✅ Already claimed check
if (Bot.getProperty(claimedKey)) {
  Api.sendMessage({
    text: "❌ You have already <b>claimed</b> this bonus.",
    parse_mode: "html"
  });
  return;
}

// ✅ Check if user limit exceeded
if (promoData.claimedUsers && promoData.claimedUsers.length >= promoData.maxUsers) {
  Api.sendMessage({
    text: "❌ This code has already been activated the maximum number of times!",
    parse_mode: "html"
  });
  return;
}

// ✅ Check total wager
let totalWagered = Libs.ResourcesLib.userRes("totalWagered");
if (totalWagered.value() < promoData.minWager) {
  Api.sendMessage({
    text: `❌ You need wager at least <b>$${promoData.minWager}</b> to claim this bonus.`,
    parse_mode: "html"
  });
  return;
}

// ✅ Add reward to user balance
let balance = Libs.ResourcesLib.userRes("balance");
balance.add(promoData.reward);

// ✅ Mark as claimed
Bot.setProperty(claimedKey, true, "boolean");

// ✅ Add user to claimedUsers array
if (!promoData.claimedUsers) {
  promoData.claimedUsers = [];
}
promoData.claimedUsers.push(userID);
Bot.setProperty("promoCode_" + code, JSON.stringify(promoData), "string");

// ✅ Success message
Api.sendMessage({
  text: `✅ You successfully claimed <b>$${promoData.reward}</b>`,
  parse_mode: "html",
  disable_web_page_preview: true
});
