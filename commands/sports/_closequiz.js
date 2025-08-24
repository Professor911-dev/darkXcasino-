/*CMD
  command: /closequiz
  help: 
  need_reply: false
  auto_retry_time: 
  folder: sports

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// CMD: /closequiz

if (user.telegramid != 5075000706) return Bot.sendMessage("❌ You are not admin.");

let args = message.split("/closequiz ")[1];
if (!args) return Bot.sendMessage("❗Usage:\n/closequiz quiz_id|correct_answer|win_msg|lose_msg");

let parts = args.split("|");
if (parts.length < 4) return Bot.sendMessage("❗Usage:\n/closequiz quiz_id|correct_answer|win_msg|lose_msg");

let quizId = parts[0].trim();
let result = parts[1].trim();
let winMsg = parts[2].trim();
let loseMsg = parts[3].trim();

let quiz = Bot.getProperty("quiz_" + quizId);
if (!quiz) return Bot.sendMessage("❌ Invalid Quiz ID.");

let allBets = Bot.getProperty("all_quiz_bets", {});
if (!allBets[quizId]) return Bot.sendMessage("❌ No bets found for this quiz.");

for (let userId in allBets[quizId]) {
  let bet = allBets[quizId][userId];
  let userRes = Libs.ResourcesLib.anotherUserRes("balance", userId);

  if (bet.status !== "active") continue;

  if (bet.option.toLowerCase() === result.toLowerCase()) {
    let winAmount = bet.amount * 1.8;  // 1.8x odds here
    userRes.add(winAmount);

    let sendWinMsg = winMsg.replace("{amount}", winAmount.toFixed(2));

    Api.sendMessage({
      chat_id: userId,
      text: sendWinMsg,
      parse_mode: "Markdown"
    });

    bet.status = "won";
  } else {
    let sendLoseMsg = loseMsg;

    Api.sendMessage({
      chat_id: userId,
      text: sendLoseMsg,
      parse_mode: "Markdown"
    });

    bet.status = "lost";
  }

  // Update bet history
  let history = Bot.getProperty("bet_history_" + userId, []);
  for (let i = 0; i < history.length; i++) {
    if (history[i].quizId === quizId && history[i].status === "active") {
      history[i].status = bet.status;
      break;
    }
  }
  Bot.setProperty("bet_history_" + userId, history, "json");
}

Bot.setProperty("all_quiz_bets", allBets, "json");
Bot.setProperty("quiz_" + quizId, null);
