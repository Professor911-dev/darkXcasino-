/*CMD
  command: /play_with_bot
  help: 
  need_reply: false
  auto_retry_time: 
  folder: bot play

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// Normalize params to empty string if undefined
params = params || "";

if (params.trim() === "") {
  return Api.editMessageText({
    text: "*Select a target score\n\nIf you get a higher score than the bot, you will win!*",
    parse_mode: "Markdown",
    message_id: request.message.message_id,
    reply_markup: {
      inline_keyboard: [
        [{ text: "1 Score target", callback_data: "/play_with_bot 1" }],
        [{ text: "2 Score target", callback_data: "/play_with_bot 2" }],
        [{ text: "3 Score target", callback_data: "/play_with_bot 3" }],
        [{ text: "Cancel ❌", callback_data: "/home" }]
      ]
    }
  });
}

const parts = params.split(" ");
if (parts.length === 1 && !isNaN(parts[0]) && parseInt(parts[0]) >= 1 && parseInt(parts[0]) <= 3) {
  const target = parts[0];
  return Api.editMessageText({
    message_id: request.message.message_id,
    text: `<b>Your selected target score: ${target}\n\nNow select the amount to play!</b>`,
    parse_mode: "HTML",
    reply_markup: {
      inline_keyboard: [
        [
          { text: "$1", callback_data: `/play_with_bot ${target} 1` },
          { text: "$2", callback_data: `/play_with_bot ${target} 2` }
        ],
        [
          { text: "$5", callback_data: `/play_with_bot ${target} 5` },
          { text: "$10", callback_data: `/play_with_bot ${target} 10` }
        ],
        [{ text: "Cancel ❌", callback_data: `/play_with_bot` }]
      ]
    }
  });
}

if (
  parts.length === 2 &&
  !isNaN(parts[0]) &&
  parseInt(parts[0]) >= 1 &&
  parseInt(parts[0]) <= 3 &&
  !isNaN(parts[1])
) {
  const target = parts[0];
  const amount = parts[1];
  return Api.editMessageText({
    text: `<b>Let's start the game</b>\n<b>Target:</b> ${target}\n<b>Amount:</b> ${amount}\n\n<i>Click "Start Game" button to start the match, bot will roll first then you will get chance to roll, if you get higher roll then you will earn +1 score, first one to reach the targeted score will win.</i>`,
    parse_mode: "HTML",
    message_id: request.message.message_id,
    reply_markup: {
      inline_keyboard: [
        [{ text: "Start Game", callback_data: `/play_with_bot2 ${amount} ${target}` }],
        [{ text: "Cancel ❌", callback_data: `/play_with_bot ${target}` }]
      ]
    }
  });
}

// Fallback for invalid input
return Api.sendMessage({
  text: "Invalid input. Please start again by selecting a target score.",
  parse_mode: "HTML"
});
