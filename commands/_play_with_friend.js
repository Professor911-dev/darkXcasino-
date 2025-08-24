/*CMD
  command: /play_with_friend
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

var group_link = Bot.getProp("group_link") || "https://t.me/gumlings";
var button = [
  [
    { text: "Go to group", url: "https://t.me/gumlings" },
    { text: "Add to your group", url: "https://t.me/" + bot.name + "?startgroup=true" }
  ],
  [{ text: "🔙 Back", callback_data: "/home" }]
];

var messageText = `*🎲 Play against friend*\n\nGo to [This Group](${group_link}) and send /dice to create a match. Anyone in the group can accept the match and play with you. If you want to play with your friends, then invite them to our group.`;

if (request && request.message) {
  Api.editMessageText({
    message_id: request.message.message_id,
    text: messageText,
    disable_web_page_preview: true,
    parse_mode: "markdown",
    reply_markup: { inline_keyboard: button }
  });
} else {
  Api.sendMessage({
    text: messageText,
    disable_web_page_preview: true,
    parse_mode: "markdown",
    reply_markup: { inline_keyboard: button }
  });
}
