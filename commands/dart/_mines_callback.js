/*CMD
  command: /mines_callback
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

/** COMMAND: /mines_callback */

let data = params;

if (data.startsWith("grid_")) {
  let grid = parseInt(data.split("_")[1]);
  User.setProperty("grid", grid);
  Bot.runCommand("/mines");
}

if (data.startsWith("mines_")) {
  let mines = parseInt(data.split("_")[1]);
  User.setProperty("mines", mines);
  Bot.runCommand("/mines");
}

if (data.startsWith("bet_")) {
  let bal = Libs.ResourcesLib.userRes("balance").value();
  let val = data.split("_")[1];
  let amount = 0;

  if (val === "25") amount = bal * 0.25;
  else if (val === "50") amount = bal * 0.5;
  else amount = bal;

  User.setProperty("mine_bet", parseFloat(amount.toFixed(4)));
  Bot.runCommand("/mines");
}

if (data === "start_mines") {
  let bet = User.getProperty("mine_bet");
  let grid = User.getProperty("grid") || 5;
  let mines = User.getProperty("mines") || 2;

  if (!bet || bet <= 0) {
    return Bot.answerCallbackQuery({ text: "❌ Select bet first" });
  }

  let bal = Libs.ResourcesLib.userRes("balance");
  if (bal.value() < bet) {
    return Bot.answerCallbackQuery({ text: "❌ Not enough balance" });
  }

  // Deduct & start game
  bal.add(-bet);
  Bot.runCommand("/mines_start");
}
