import admin from 'firebase-admin';
import moment from 'moment';
import momentTimezone from 'moment-timezone';
const timezone = 'Asia/Dhaka';

// Initialize Firebase
const serviceAccount = JSON.parse(Buffer.from(process.env.FIREBASE_CREDENTIALS, 'base64').toString('utf8'));

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

// CORRECT way to get messaging instance
const messaging = admin.messaging; // No parentheses here - it's a getter function

// Unique device tokens (replace with your actual tokens)
const tokens = [''];

const scheduledTime = '2025-05-24 11:48:00';

async function sendScheduledNotification() {
  const sendTime = momentTimezone(scheduledTime, 'YYYY-MM-DD HH:mm:ss').tz(timezone);
  const now = momentTimezone().tz(timezone);
  const delayMs = sendTime.diff(now);
  console.log(scheduledTime, delayMs);
  if (delayMs <= 0) {
    console.log('Scheduled time is in the past!');
    return;
  }

  // Message payload for multicast
  const message = {
    tokens, // Array of tokens
    notification: {
      title: 'Scheduled Notification',
      body: `This was scheduled for ${scheduledTime}`
    },
    data: {
      scheduled_time: scheduledTime,
      type: 'scheduled_alert'
    },
    android: {
      ttl: scheduledTime
    },
    apns: {
      headers: {
        'apns-expiration': Math.floor(sendTime.valueOf() / 1000).toString()
      }
    }
  };

  console.log(`Attempting to send to ${tokens.length} devices...`);

  try {
    // CORRECT multicast sending syntax
    const response = await messaging().sendEachForMulticast(message);
    
    console.log('Results:', {
      successCount: response.successCount,
      failureCount: response.failureCount
    });

    response.responses.forEach((result, index) => {
      console.log(result);
      console.log(`Token ${tokens[index].substring(0, 10)}...:`, 
        result.success ? '✅ Success' : `❌ Failed (${result.error?.message})`);
    });

    return response;
  } catch (error) {
    console.error('Fatal error:', error);
    throw error;
  }
}

// Execute
sendScheduledNotification().catch(console.error);