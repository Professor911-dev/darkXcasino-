/*CMD
  command: /flip
  help: 
  need_reply: false
  auto_retry_time: 
  folder: flip Game

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

kvar balance = Libs.ResourcesLib.userRes("balance"); // Fetch user balance

if (!params) {
  Api.sendMessage({
    text: "*❌ Invalid input. Please send /flip with amount.\n\nExample:*\n`/flip 10`, `/flip all` or `/flip half`",
    parse_mode: "markdown"
  });
  return;
}

var amount;

if (params.toUpperCase() === "ALL") {
  if (balance.value() < 2) {
    Api.sendMessage({
      text: "❌ Insufficient balance! You need at least 2 to use 'all'.",
      parse_mode: "markdown",
      reply_to_message_id: request.message_id
    });
    return;
  }
  amount = balance.value();
} else if (params.toUpperCase() === "HALF") {
  if (balance.value() < 2) {
    Api.sendMessage({
      text: "❌ Insufficient balance! You need at least 2 to use 'half'.",
      parse_mode: "markdown",
      reply_to_message_id: request.message_id
    });
    return;
  }
  amount = balance.value() / 2;
} else if (!isNaN(params) && params >= 1 && params <= balance.value()) {
  amount = parseFloat(params);
} else {
  Api.sendMessage({
    text: `❌ Invalid amount. It must be a number between 1 and ${balance.value().toFixed(2)}, or 'all'/'half'.`,
     reply_to_message_id: request.message_id
  });
  return;
}

var gameId = Math.random().toString(36).substring(2, 10);

Bot.setProp({
  name: "flip"+gameId,
  value: {
    creatorId: user.telegramid,
    creatorName: user.first_name,
    amount: parseFloat(amount).toFixed(2)
  },
  type: "json"
});

Api.sendMessage({
  text: `<b>🪙 New flip game created by <a href="tg://user?id=${user.telegramid}">${user.first_name}</a></b>\n\n<b>Amount:</b> ${amount.toFixed(2)} ${params.toUpperCase() === "ALL" || params.toUpperCase() === "HALF" ? `(${params.toUpperCase()})` : ""}\n<b>Match Maker:</b> ${user.telegramid}\n\n<b>Please select your side, head or tail, or cancel the game:</b>`,
  parse_mode: "html",
  reply_markup: {
    inline_keyboard: [
      [{ text: "Head (Dragon)", callback_data: `/select ${gameId} head` }, { text: "Tail (Devil)", callback_data: `/select ${gameId} tail` }],
      [{ text: "❌ Cancel", callback_data: `/cancelFlip ${gameId}` }]
    ]
  }
});
