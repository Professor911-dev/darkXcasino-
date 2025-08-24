/*CMD
  command: /dr_delay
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

/* CMD: /dr_delay */

// Dice ka result capture karke 5 sec baad /dr_result call karenge
Bot.run({
  command: "/dr_result",
  options: { 
    result: request.dice,      // 🎲 dice ka object
    msg_id: request.message_id // original dice message id
  },
  run_after: 5   // ⏳ 5 sec delay
});
