/*CMD
  command: /tower_startb
  help: 
  need_reply: false
  auto_retry_time: 
  folder: tower

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// ✅ Fetch GLOBAL tower_data without owner check
let stored = Bot.getProperty("tower_data") || {};

// ✅ Bet setup
let bet = User.getProperty("tower_bet") || 1;
let balanceRes = Libs.ResourcesLib.userRes("balance");

// ✅ Balance check with inline alert
if (balanceRes.value() < bet) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "❌ You do not have enough balance to start the game.",
    show_alert: false
  });
  return;
}

// ✅ Deduct the bet
balanceRes.remove(bet);

// ✅ Set GLOBAL lock without owner restriction
Bot.setProperty("tower_data", {}, "json");
Bot.setProperty("tower_active", true, "bool");

// ✅ Initialize game data for user
User.setProperty("tower_active", true, "bool");
User.setProperty("tower_level", 0, "integer");
User.setProperty("tower_multiplier", 1.0, "float");
User.setProperty("tower_opened", JSON.stringify([]), "json");
User.setProperty("tower_can_cashout", false, "bool");

// ✅ Start first play screen
Bot.runCommand("/tower_playb");
