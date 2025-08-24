/*CMD
  command: /internal_reset_monthly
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

// This command will be triggered by /resetmonthly all internally
User.setProperty("monthlyClaimTime", 0, "integer");
