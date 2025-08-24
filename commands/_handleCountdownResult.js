/*CMD
  command: /handleCountdownResult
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

// Command: /handleCountdownResult

let message_id = content.message_id; // from Api.sendMessage response
let chat_id = options.chat_id;
let end_time = options.end_time;
let rakebackAmount = options.rakebackAmount;

Bot.run({
  command: "/updateRakebackCountdown",
  options: {
    msg_id: message_id,
    chat_id: chat_id,
    end_time: end_time,
    rakebackAmount: rakebackAmount
  },
  run_after: 5 // seconds
});
