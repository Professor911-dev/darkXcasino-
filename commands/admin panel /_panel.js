/*CMD
  command: /panel
  help: 
  need_reply: false
  auto_retry_time: 
  folder: admin panel 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var admins = [6968869222];
if (!admins.includes(user.telegramid)) {
  return Bot.sendMessage("Access Denied.");
}

var depoApi = Bot.getProp("depoApi") || "Not set";
var payoutApi = Bot.getProp("payoutApi", "Not set")
var minBet = Bot.getProp("minBet", "Not Set")
var playingGroup = Bot.getProp("playingGroup", "Not Set")
var alertChannel = Bot.getProp("alertChannel", "Not Set")

Api.sendMessage({
  text: `<b>You can manage your bot from this admin panel\n\nDeposit Api:</> ${depoApi}\n<b>Payout Api:</> ${payoutApi}\n<b>Min Bet:</> ${minBet}\n<b>Playing Grou:</> ${playingGroup}\n<b>Alert Channel:</> ${alertChannel}`,
  parse_mode: "html",
  reply_markup: {
    inline_keyboard: [
    [{text: "Change Deposit Key", callback_data: "/depoApi"}],
    [{text: "Change Payout Key", callback_data: "/payoutKey"}],
    [{text: "Add/Remove Balance", callback_data: "/add"}],
    [{text: "Change Playing Group", callback_data: "/playingGroup"}],
    [{text: "Change Alert Channel", callback_data: "/paymentChannel"}],
    [{text: "Change minimum Bet", callback_data: "/minBet"}]
    ]
  }
});
