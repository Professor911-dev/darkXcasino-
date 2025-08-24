/*CMD
  command: /basketball_points
  help: 
  need_reply: false
  auto_retry_time: 
  folder: basket

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// Callback: /basketball_points 2•123456789•100  
let data = params.split("•");  

let targetPoints = data[0];           // 1, 2, or 3  
let creatorId = data[1];              // The user who created the game  
let betAmount = parseFloat(data[2]);  // Bet amount  

// Match emoji lock for basketball (set once for current user)  
var matchEmoji = "🏀"; // basketball emoji  
User.setProperty("matchEmoji", matchEmoji, "string");  

if (creatorId === String(user.telegramid)) {  
  Api.editMessageText({  
    message_id: request.message.message_id,  
    text: `*🏀 Game Confirmation*\n\n*Bet Amount:* ₹${betAmount}\n*Points to Win:* ${targetPoints}\n*Multiplier:* 1.90x\n\nPlease confirm to proceed.`,  
    parse_mode: "Markdown",  
    reply_markup: {  
      inline_keyboard: [  
        [  
          {  
            text: "✅ Confirm",  
            callback_data: `/confirm_basketball ${targetPoints}-•${creatorId}-•${betAmount}`  
          },  
          {  
            text: "🤖 Play with Bot",  
            callback_data: `/playbask1 ${betAmount} ${targetPoints}`  
          }  
        ],  
        [  
          {  
            text: "❌ Cancel",  
            callback_data: `/cancelGhajGi78g ${creatorId}`  
          }  
        ]  
      ]  
    }  
  });  
}
