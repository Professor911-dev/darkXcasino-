/*CMD
  command: /selectmines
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

if (command.startsWith("/selectmines")) {
  let parts = command.split(" ");
  let minesCount = parseInt(parts[1]) || 3;

  Bot.setProperty("mines_selected_" + user.telegramid, minesCount, "number");

  let bal = Libs.ResourcesLib.userRes("balance");
  let selectedMines = minesCount;

  let minesButtons = [1,2,3,4,5].map(num => {
    return {
      text: selectedMines === num ? `✅ ${num} Mines` : `${num} Mines`,
      command: `/selectmines ${num}`
    };
  });

  let keyboard = [
    minesButtons,
    [{ text: "▶️ Start Game", command: "/startmines" }]
  ];

  Api.editMessage({
    text: `🎯 *Mines Game Setup*\n\nYour balance: $${bal.value().toFixed(2)}\n\nSelect how many mines you want and then press Start.`,
    parse_mode: "Markdown",
    reply_markup: { inline_keyboard: keyboard }
  });
}
