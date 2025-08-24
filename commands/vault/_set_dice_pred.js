/*CMD
  command: /set_dice_pred
  help: 
  need_reply: false
  auto_retry_time: 
  folder: vault

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let num = parseInt(params);
if (!num || num < 1 || num > 6) return;

let game = User.getProperty("dice_pred") || { bet: 1.00 };
game.selected = num;
User.setProperty("dice_pred", game, "json");

let msg_id = User.getProperty("dice_pred_msg");
if (!msg_id) return Bot.sendMessage("❌ Message not found.");

function getKeyboard(sel) {
  let btns = [];
  for (let i = 1; i <= 6; i++) {
    let title = sel === i ? `${i} ✅` : `${i}`;
    let cmd = `/set_dice_pred ${i}`;
    btns.push({ title: title, command: cmd });
  }
  return [
    [btns[0], btns[1], btns[2]],
    [btns[3], btns[4], btns[5]],
    [{ title: "🎯 Start", command: "/start_dice_pred" }]
  ];
}

// Edit same message
Api.editMessageText({
  chat_id: user.telegramid,
  message_id: msg_id,
  text: `🎲 *Dice Prediction Game*\n\n💰 Balance: *$${Libs.ResourcesLib.userRes("balance").value().toFixed(2)}*\n🎯 Bet: *$${game.bet}*\n✅ Selected: *${num}*`,
  parse_mode: "Markdown",
  reply_markup: { inline_keyboard: getKeyboard(num) }
});
