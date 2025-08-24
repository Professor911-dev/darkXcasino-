/*CMD
  command: /onCreateAddress
  help: 
  need_reply: false
  auto_retry_time: 
  folder: deposit

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var data = JSON.parse(content)
if (data.result === 100) {
  User.setProp("depAddress",data.address, "string")  
  Bot.runCommand("/deposit")
  
}
