/*CMD
  command: /addwithdraw
  help: 
  need_reply: false
  auto_retry_time: 
  folder: withdraw

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var previousAmount = User.getProp("withdrawAmount") || "0";

if (params === "cut") {
  // Remove the last digit
  previousAmount = previousAmount.slice(0, -1) || "0";
  User.setProp("withdrawAmount", previousAmount);
  Bot.runCommand("/withdraw");
  return;
}

// Add new digit or dot to the amount
if (/^[0-9.]$/.test(params)) {
  // Avoid multiple dots in the amount
  if (params === "." && previousAmount.includes(".")) {
    Bot.runCommand("/withdraw");
    return;
  }

  // Append the digit/dot
  previousAmount = previousAmount === "0" && params !== "." ? params : previousAmount + params;
  User.setProp("withdrawAmount", previousAmount);
  Bot.runCommand("/withdraw");
}
