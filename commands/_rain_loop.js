/*CMD
  command: /rain_loop
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// CMD: /rain_loop <amount> <number_of_users>

// Helper: Pick random from list
function pickRandomUsers(list, count) {
  let shuffled = list.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

let adminId = 5075000706;
if (user.telegramid != adminId) {
  return Bot.sendMessage("❌ Only admin can use this command.");
}

let raw = params ? params.trim().split(" ") : [];
let rainAmount = parseFloat(raw[0]);
let numberOfUsers = parseInt(raw[1]);

if (!rainAmount || rainAmount <= 0 || !numberOfUsers || numberOfUsers <= 0) {
  Bot.sendMessage("❌ Usage:\n/rain_loop <amount> <number_of_users>\nExample:\n`/rain_loop 10 5`", {
    parse_mode: "Markdown"
  });
  return;
}

// Stop Check
let active = Bot.getProperty("rain_loop_active", true);
if (active === false) {
  return Bot.sendMessage("⛔ Rain loop has been stopped. Use /rain_loop again to restart.");
}

// Get all users
let userList = Bot.getProperty("userList") || [];

let eligibleUsers = [];
for (let i = 0; i < userList.length; i++) {
  let id = userList[i];
  let wager = Libs.ResourcesLib.userRes("totalWagered", id).value();
  if (wager >= 1) {  // Only if wagered at least $1
    eligibleUsers.push(id);
  }
}

if (eligibleUsers.length < numberOfUsers) {
  return Bot.sendMessage(`❌ Not enough eligible users. Found: ${eligibleUsers.length}`);
}

// Select random eligible users
let selected = pickRandomUsers(eligibleUsers, numberOfUsers);
let perUser = rainAmount / numberOfUsers;

let msg = `🌧️ *Rain of $${rainAmount.toFixed(2)}* for ${numberOfUsers} users\nBy: rain gumlings bot 🤖\n\n👥 *Winners:*\n`;

for (let i = 0; i < selected.length; i++) {
  let userId = selected[i];
  let bal = Libs.ResourcesLib.userRes("balance", userId);
  bal.add(perUser);

  let uname = Bot.getProperty("username_by_id_" + userId);
  msg += `• ${uname ? uname : "user#" + userId}\n`;

  // Notify user
  Bot.sendMessageToChatWithId(userId, `🌧️ You received *$${perUser.toFixed(2)}* from Rain`, {
    parse_mode: "Markdown"
  });
}

// Send to group
Api.sendMessage({
  chat_id: -1002152663167, // your group ID
  text: msg,
  parse_mode: "Markdown"
});

// Loop again after 60 sec
Bot.run({
  command: "/rain_loop " + rainAmount + " " + numberOfUsers,
  run_after: 120
});
