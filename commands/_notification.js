/*CMD
  command: /notification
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

// Command: /notification emoji | userid | text | time(optional)

let admin_id = 5075000706; // replace with your Telegram ID

if (user.telegramid != admin_id) {
  Api.sendMessage({ text: "🚫 You are not authorized to send notifications." });
  return;
}

// Parse input
if (!params || !params.includes("|")) {
  Api.sendMessage({ text: "⚠️ Usage:\n/notification emoji | userid | text | time(optional)" });
  return;
}

let parts = params.split("|");
let emoji = parts[0]?.trim();
let targetId = parts[1]?.trim();
let text = parts[2]?.trim();
let customTime = parts[3]?.trim(); // optional

if (!emoji || !targetId || !text) {
  Api.sendMessage({ text: "⚠️ Usage:\n/notification emoji | userid | text | time(optional)" });
  return;
}

// ✅ If admin did not provide time, leave it blank
let timeToUse = customTime || "";

// ✅ Create structured notification
let notif = {
  emoji: emoji,
  text: text,
  time: timeToUse
};

// ✅ Function to add notification if notifications are ON and send alert
function addNotification(uid, notificationObject) {
  let notificationsOff = Bot.getProperty("notifications_off_" + uid);
  if (notificationsOff) {
    return false;
  }
  
  let key = "notifications_" + uid;
  let notifications = Bot.getProperty(key, []);
  notifications.unshift(notificationObject); // newest first
  Bot.setProperty(key, notifications, "json");

  // ✅ Send alert message with "Check Notifications" button
  Api.sendMessage({
    chat_id: uid,
    text: "🔔 You have a new notification.",
    reply_markup: {
      inline_keyboard: [
        [
          { text: "📬 Check Notifications", callback_data: "/notifications" }
        ]
      ]
    }
  });

  return true;
}

// ✅ Send to all users if "all" specified
if (targetId.toLowerCase() === "all") {
  let allUsers = Bot.getProperty("all_users_list", []);
  
  if (!allUsers || allUsers.length === 0) {
    Api.sendMessage({ text: "⚠️ No users found in all_users_list." });
    return;
  }

  let sentCount = 0;
  for (let i = 0; i < allUsers.length; i++) {
    let uid = allUsers[i];
    let sent = addNotification(uid, notif);
    if (sent) {
      sentCount++;
    }
  }

  Api.sendMessage({
    text: `✅ Notification sent to <b>${sentCount}</b> users:\n${emoji} ${text}${timeToUse ? " | " + timeToUse : ""}`,
    parse_mode: "HTML"
  });
} else {
  // ✅ Send to specific user
  let sent = addNotification(targetId, notif);

  if (sent) {
    Api.sendMessage({
      text: `✅ Notification sent to user <code>${targetId}</code>:\n${emoji} ${text}${timeToUse ? " | " + timeToUse : ""}`,
      parse_mode: "HTML"
    });
  } else {
    Api.sendMessage({
      text: `⚠️ User <code>${targetId}</code> has notifications OFF. Message not sent.`,
      parse_mode: "HTML"
    });
  }
}
