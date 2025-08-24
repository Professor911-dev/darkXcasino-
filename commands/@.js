/*CMD
  command: @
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

let list = new List({ name: "TopWagered" })
  if (!list.exist) {
    list.create()
  }
  User.setProperty({
    name: "userWageredTData",
    value: Libs.ResourcesLib.anotherUserRes("totalWagered", user.telegramid).value(2).toFixed(2),
    type: "float",
    list: list
  })
