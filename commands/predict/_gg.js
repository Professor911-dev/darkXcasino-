/*CMD
  command: /gg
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
let balanceRes = Libs.ResourcesLib.userRes("balance");
let balance = balanceRes.value();

// ✅ If previous bet provided, use it
let bet = options.lastBet ? options.lastBet : minBet;

// ✅ If previous bet not provided, parse user params
if (!options.lastBet) {
  let rawParams = params ? params.trim().toLowerCase() : "";

  if (!rawParams || rawParams === "") {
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
}

// ✅ Enforce min/max
if (isNaN(bet) || bet < minBet) {
  Bot.sendMessage(`❌ Minimum bet is ₹${minBet}`);
  bet = minBet;
}
if (bet > balance) {
  if (request && request.id) {
    Api.answerCallbackQuery({
      callback_query_id: request.id,
      text: "❌ Not enough balance",
      show_alert: false
    });
  } else {
    Bot.sendMessage(`❌ Not enough balance to place this bet.`);
  }
  bet = minBet;
}

// ✅ Initialize stored session
let stored = {
  bet: bet,
  selected: [],
  owner_id: user.telegramid
};
User.setProperty("dice_pred", stored, "json");

// ✅ Build keyboard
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

// ✅ Send prediction grid directly
Api.sendMessage({
  chat_id: chat.chatid,
  text:
    `🎲 *Dice Prediction*\n\n` +
    `Balance: *₹${balance.toFixed(2)}*\n` +
    `Multiplier: *1.00x*\n\n` +
    `Make your prediction:`,
  parse_mode: "Markdown",
  reply_markup: getKeyboard([], bet),
  on_result: "/save_dice_msg_id"
});
