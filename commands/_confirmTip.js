/*CMD
  command: /confirmTip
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

let parts = params.split(" ");
let uid = parseInt(parts[0]);
let amount = parseFloat(parts[1]);

let resource = Libs.ResourcesLib.userRes("balance");
let anotherUserRes = Libs.ResourcesLib.anotherUserRes("balance", uid);
let houseBalance = Libs.ResourcesLib.anotherChatRes("house_balance", "global");

if (resource.value() < amount) {
  return Bot.sendMessage("❌ You don't have enough balance to complete the tip.");
}

// Tip process
resource.remove(amount);
anotherUserRes.add(amount);
houseBalance.add(amount); // optional house cut

Api.editMessageText({
  chat_id: chat.chatid,
  message_id: message.message_id,
  text: `✅ Tipped <b>$${amount.toFixed(2)}</b> to <a href="tg://user?id=${uid}">user</a> successfully.`,
  parse_mode: "html"
});
