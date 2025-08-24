/*CMD
  command: /save_dice_msg_id
  help: 
  need_reply: false
  auto_retry_time: 
  folder: predict

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// /save_dice_msg_id
let res = options.result;
if (res && res.message_id) {
  User.setProperty("dice_pred_msg", res.message_id, "integer");
}
