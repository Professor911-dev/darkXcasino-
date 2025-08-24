/*CMD
  command: /betting
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// === /betting command: show match + odds + bet buttons ===
if (request.message && request.message.text === "/betting") {
  const MATCH_NAME = "Sunrisers Hyderabad (SRH) vs Kolkata Knight Riders (KKR)";
  const MATCH_TIME = "Today 7:30 PM";

  if (!Bot.getProperty("total_A")) Bot.setProperty("total_A", 0, "float");
  if (!Bot.getProperty("total_B")) Bot.setProperty("total_B", 0, "float");

  let totalA = Bot.getProperty("total_A");
  let totalB = Bot.getProperty("total_B");

  function getOdds(a, b) {
    a = a || 1;
    b = b || 1;
    return [ (1 + b/a).toFixed(2), (1 + a/b).toFixed(2) ];
  }

  let [oddsA, oddsB] = getOdds(totalA, totalB);

  Api.sendMessage({
    text: `*Today's Match*\n${MATCH_NAME}\nTime: ${MATCH_TIME}\n\n*Live Odds:*\nTeam A: ${oddsA}x\nTeam B: ${oddsB}x\n\nChoose your team to bet:`,
    parse_mode: "Markdown",
    reply_markup: {
      inline_keyboard: [
        [{ text: `Team A (${oddsA}x)`, callback_data: `/bet TeamA_${oddsA}` }],
        [{ text: `Team B (${oddsB}x)`, callback_data: `/bet TeamB_${oddsB}` }],
        [{ text: "Cancel", callback_data: "/cancel" }]
      ]
    }
  });
  return;
}

// === /bet callback: ask bet amount ===
if (request.data && request.data.startsWith("/bet")) {
  let parts = request.data.split(" ");
  if (parts.length < 2) parts = request.data.split("_");
  let team = parts[1];
  let odds = parseFloat(parts[2]);

  User.setProperty("waiting_for_amount", true, "boolean");
  User.setProperty("selected_team", team, "string");
  User.setProperty("selected_odds", odds, "float");

  Api.sendMessage({
    text: `You selected *${team}* at odds *${odds}x*.\nPlease enter your bet amount:`,
    parse_mode: "Markdown",
    reply_markup: {
      keyboard: [["Cancel"]],
      resize_keyboard: true,
      one_time_keyboard: true
    }
  });
  return;
}

// === Bet amount input handling ===
if (User.getProperty("waiting_for_amount")) {
  if (request.message.text.toLowerCase() === "cancel") {
    User.setProperty("waiting_for_amount", false);
    User.setProperty("selected_team", null);
    User.setProperty("selected_odds", null);

    Api.sendMessage({ text: "Bet cancelled.", reply_markup: { remove_keyboard: true } });
    return;
  }

  let amount = parseFloat(request.message.text);
  if (isNaN(amount) || amount <= 0) {
    Api.sendMessage({ text: "❌ Please enter a valid positive number for bet amount." });
    return;
  }

  let balance = Libs.ResourcesLib.userRes("balance");
  if (amount > balance.value()) {
    Api.sendMessage({ text: "❌ You don't have enough balance for this bet." });
    return;
  }

  let team = User.getProperty("selected_team");
  let odds = User.getProperty("selected_odds");

  balance.add(-amount);

  let propKey = "total_" + (team === "TeamA" ? "A" : "B");
  let totalBet = Bot.getProperty(propKey) || 0;
  Bot.setProperty(propKey, totalBet + amount, "float");

  let MATCH_ID = "match_001";
  let bets = Bot.getProperty("bets_" + MATCH_ID) || [];
  bets.push({
    user_id: user.telegramid,
    team: team,
    amount: amount,
    odds: odds,
    settled: false
  });
  Bot.setProperty("bets_" + MATCH_ID, bets, "json");

  User.setProperty("waiting_for_amount", false);
  User.setProperty("selected_team", null);
  User.setProperty("selected_odds", null);

  Api.sendMessage({
    text: `✅ Bet placed!\nTeam: *${team}*\nAmount: $${amount.toFixed(2)}\nOdds: ${odds}x`,
    parse_mode: "Markdown",
    reply_markup: { remove_keyboard: true }
  });

  return;
}

// === Cancel command ===
if (request.data === "/cancel" || (request.message && request.message.text.toLowerCase() === "cancel")) {
  User.setProperty("waiting_for_amount", false);
  User.setProperty("selected_team", null);
  User.setProperty("selected_odds", null);

  Api.sendMessage({
    text: "Operation cancelled.",
    reply_markup: { remove_keyboard: true }
  });
  return;
}

// === Admin /settle command to settle bets and payout winners ===
if (request.message && request.message.text && request.message.text.startsWith("/settle")) {
  // Replace YOUR_ADMIN_ID with your actual Telegram user id
  const ADMIN_ID = YOUR_ADMIN_ID;
  if (user.telegramid != ADMIN_ID) {
    Api.sendMessage({ text: "❌ You are not authorized to use this command." });
    return;
  }

  let parts = request.message.text.split(" ");
  if (parts.length < 2) {
    Api.sendMessage({ text: "Usage: /settle TeamA or /settle TeamB" });
    return;
  }

  let winner = parts[1];
  let MATCH_ID = "match_001";
  let bets = Bot.getProperty("bets_" + MATCH_ID) || [];

  bets.forEach(bet => {
    if (!bet.settled) {
      let userBal = Libs.ResourcesLib.userRes("balance", bet.user_id);
      if (bet.team === winner) {
        let payout = bet.amount * bet.odds;
        userBal.add(payout);
        Bot.sendMessageToChatWithId(bet.user_id, `🎉 You won!\nTeam: ${bet.team}\nYou received $${payout.toFixed(2)}`);
      } else {
        Bot.sendMessageToChatWithId(bet.user_id, `😞 You lost the bet on ${bet.team}.`);
      }
      bet.settled = true;
    }
  });

  Bot.setProperty("bets_" + MATCH_ID, bets, "json");
  Bot.setProperty("total_A", 0, "float");
  Bot.setProperty("total_B", 0, "float");

  Api.sendMessage({ text: "Bets settled for the match." });
  return;
}
