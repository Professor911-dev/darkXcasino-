/*CMD
  command: /setWallet
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: *Send me your USDT BEP20 address*

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (!message) {
  return Bot.sendMessage("*Please send me your USDT - BEP20 address, this wallet will be used for future withdrawals*")
}

if (chat.chat_type !== "private") {
  return Bot.sendMessage("Not in group chat", {is_reply: true})
}

User.setProp("wallet", message)
Api.sendMessage({
  text: "*USDT wallet address set-up successfully.\nAddress: *"+message,
  parse_mode: "markdown",
  reply_markup: {
    inline_keyboard: [[{text: "Go to withdraw 💸", callback_data: "/withdraw"}], [{text: "Go to Home 🏠", callback_data: "/home"}]]
  }
})
