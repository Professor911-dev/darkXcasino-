/*CMD
  command: new_chat_members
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

Bot.on("new_chat_members", (ctx) => {
  let newMembers = ctx.message.new_chat_members;
  let groupId = ctx.chat.id;

  let groupMembers = Libs.ResourcesLib.anotherChatRes("groupMembers", groupId);

  newMembers.forEach((member) => {
    let current = groupMembers.value();
    if (!current.includes(member.id)) {
      if (current) {
        groupMembers.set(current + "," + member.id);
      } else {
        groupMembers.set(member.id.toString());
      }
    }
  });
});
