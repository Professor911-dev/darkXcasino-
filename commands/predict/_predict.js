/*CMD
  command: /predict
  help: 
  need_reply: false
  auto_retry_time: 
  folder: predict

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let minBet = 0.5;
let fixedMaxBet = Bot.getProperty("predict_maxbet") || 20; // default 20
let balanceRes = Libs.ResourcesLib.userRes("balance");
let balance = balanceRes.value();

let rawParams = params ? params.trim().toLowerCase() : "";
let isPlayButton = request && request.data && request.data === "/predict";
let bet = minBet;

// ✅ If user typed `/predict` with no amount, show Play Menu
if (!rawParams && !isPlayButton) {
  Api.sendMessage({
    chat_id: chat.chatid,
    text:
      `🎲 *Dice Prediction*\n\n` +
      `Try to guess the outcome of the dice!\n\n` +
      `Tip: to quickly start the, type /predict <bet>\n\n` +
      `*Examples:*\n` +
      `/predict 10 - bet $10\n` +
      `/predict half - bet half of the balance\n` +
      `/predict all - go all-in`,
    parse_mode: "Markdown",
    reply_markup: {
      inline_keyboard: [
        [
          { text: "✅ Play", callback_data: "/predict" },
          { text: "ℹ️ Rules", callback_data: "/dice_rules" }
        ],
        [
          { text: "⬅️ Back", callback_data: "/games" }
        ]
      ]
    }
  });
  return; // stop here, wait for Play tap
}

// ✅ If user tapped Play, delete Play Menu message
if (isPlayButton) {
  Api.deleteMessage({
    chat_id: chat.chatid,
    message_id: request.message.message_id
  });
}

// ✅ Parse bet input if any
if (!rawParams || rawParams === "" || isPlayButton) {
  bet = minBet;
} else if (rawParams === "all") {
  bet = balance;
} else if (rawParams === "half") {
  bet = +(balance / 2).toFixed(2);
} else {
  let parsedBet = parseFloat(rawParams);
  if (!isNaN(parsedBet) && parsedBet >= minBet) {
    bet = parsedBet;
  }
}

// ✅ Enforce min/max
if (isNaN(bet) || bet < minBet) {
  Bot.sendMessage(`❌ Minimum bet is ₹${minBet}`);
  bet = minBet;
}

if (bet > fixedMaxBet) {
  return Api.sendMessage({
    text: `❌ Max bet allowed is ₹${fixedMaxBet}`,
    parse_mode: "HTML",
    reply_to_message_id: request.message_id
  });
}

if (bet > balance) {
  if (request && request.id) {
    Api.answerCallbackQuery({
      callback_query_id: request.id,
      text: "❌ Not enough balance",
      show_alert: false
    });
  }
  bet = minBet;
}

// ✅ Store session
let stored = {
  bet: bet,
  selected: [],
  owner_id: user.telegramid
};
User.setProperty("dice_pred", stored, "json");

// ✅ Build prediction grid keyboard
function getKeyboard(selArr, bet) {
  return {
    inline_keyboard: [
      Array.from({ length: 6 }, (_, i) => {
        let n = i + 1;
        return { text: selArr.includes(n) ? `${n} ✅` : `${n}`, callback_data: `/select_dice ${n}` };
      }),
      [
        { text: "Half Bet", callback_data: "/half_bet" },
        { text: `Bet: ₹${bet.toFixed(2)}`, callback_data: "/bet_amount" },
        { text: "Double Bet", callback_data: "/double_bet" }
      ],
      [
        { text: "⬅️", callback_data: "/mode_left" },
        { text: "Mode: 🎲", callback_data: "/mode_current" },
        { text: "➡️", callback_data: "/mode_right" }
      ],
      [
        { text: "⬅️ Back", callback_data: "/back_menu" },
        { text: "✅ Start", callback_data: "/start_dice" }
      ]
    ]
  };
}

// ✅ Send prediction grid
Api.sendMessage({
  chat_id: chat.chatid,
  text:
    `🎲 *Dice Prediction*\n\n` +
    `Balance: *₹${balance.toFixed(2)}*\n` +
    `Multiplier: *1.00x*\n\n` +
    `Make your prediction:`,
  parse_mode: "Markdown",
  reply_to_message_id: request.message_id,
  reply_markup: getKeyboard([], bet),
  on_result: "/save_dice_msg_id"
});
