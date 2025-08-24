/*CMD
  command: emoji_detector
  help: 
  need_reply: false
  auto_retry_time: 
  folder: hilo

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let text = message.text;

if (!text) return;

if (text.includes("🎳")) {
  Bot.runCommand("bowl_emoji_logic");
}
