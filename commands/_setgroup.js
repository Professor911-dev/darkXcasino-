/*CMD
  command: /setgroup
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

// CMD: /setgroup

// Replace this with your actual group ID (-100xxxxxxxxxx)
let groupId = -1002152663167;
Bot.setProperty("thoughts_group", groupId, "integer");
Bot.sendMessage("✅ Thoughts will now be sent to: " + groupId);
