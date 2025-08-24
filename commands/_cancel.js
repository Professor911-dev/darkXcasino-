/*CMD
  command: /cancel
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: /clear
  group: 
CMD*/

var currentMatch = User.getProperty("currentMatch")

if(currentMatch){
  var data = currentMatch.split("•")
  var player1 = data[0]
  var player2 = data[1]
  var player1name = data[2]
  var player2name = data[3]
  var betAmount = data[4]
  var totalRounds = data[5]
  var player1winRound = data[6]
  var player2winRound = data[7]
  var player1lastdicevalue = data[8]
  var player2lastdicevalue = data[9]
  var currentDicePlayer = data[10]
  
  if (currentDicePlayer === "1") {
  if (player1winRound === "0" && player2winRound === "0") {
    var anBal1 = Libs.ResourcesLib.anotherUserRes("balance", parseFloat(player1));
    anBal1.add(parseFloat(betAmount));

    var anBal2 = Libs.ResourcesLib.anotherUserRes("balance", parseFloat(player2));
    anBal2.add(parseFloat(betAmount));

    User.setProperty({
      name: "currentMatch",
      value: null,
      user_telegramid: player1
    });

    User.setProperty({
      name: "currentMatch",
      value: null,
      user_telegramid: player2
    });

    Bot.setProp(player1, "not-playing");
    Bot.setProp(player2, "not-playing");

    Bot.sendMessage(
      "*Your Match has been cancelled*\n\nYour bet amount *" +
        betAmount +
        "* of both team refunded successfully.",
      { is_reply: true }
    );

    return;
  }
}

Bot.sendMessage(
  "⚠️ *You can't Cancel!\n\nDice are rolled by a player! If you both want to cancel, then contact group admin*",
  { is_reply: true }
);
return;

Bot.sendMessage("*⚠️You are not playing in any match.*", { is_reply: true });
