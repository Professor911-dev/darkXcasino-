/*CMD
  command: /vault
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

if (chat.chat_type !== "private") {
  return Bot.sendMessage("❌ This command only works in private chat.");
}

let balance = Libs.ResourcesLib.userRes("balance");
let vault = Libs.ResourcesLib.userRes("vault");
let isLocked = User.getProperty("vault_locked");

if (isLocked) {
  Api.sendMessage({
    text: "🔒 *Your vault is locked.*\nUse /unlock to access it.",
    parse_mode: "Markdown",
    reply_to_message_id: request.message_id
  });
  return;
}

Api.sendMessage({
  text:
    `🧰 *Your Vault Info*\n\n` +
    `🔐 Vault Balance: *${vault.value().toFixed(2)}$ USDT*\n` +
    `💰 Main Balance: *${balance.value().toFixed(2)}$ USDT*`,
  parse_mode: "Markdown",
  reply_to_message_id: request.message_id,
  reply_markup: {
    inline_keyboard: [
      [
        { text: "➕ Deposit", callback_data: "/vault_deposit" },
        { text: "➖ Withdraw", callback_data: "/vault_withdraw" }
      ],
      [
        { text: "🔒 Lock Vault", callback_data: "/vault_lock" }
      ]
    ]
  }
});
