import mongoose from "mongoose";
import { sendPushNotification } from "../../helpers/pushNotification.js";
import moment from 'moment-timezone';
import { logger } from "../../helpers/logger.js";
const broadcastNotification = async () => {
  try {
    logger.info("started notification scheduler")
    // Connect to MongoDB
    const db = await mongoose.connect(process.env.MONGODB_URL);
    
    // Get current time once at the start
    const nowUTC = moment.utc().toDate().toISOString();
    const campaigns = await db.connection.db.collection('notificationcampaigns')
      .find({ 
        status: 'scheduled',
        campaignStartDateTime: { 
          $lte: nowUTC 
        }
      })
      .toArray();
    logger.info(`Found ${campaigns.length} campaigns to process`)
    // Process campaigns in parallel
    await Promise.all(campaigns.map(async (campaign) => {
      const { _id: campaignId, targetedUsers, status } = campaign;
      
      // Filter only scheduled users
      const scheduledUsers = targetedUsers.filter(user => user.status === 'scheduled');
      logger.info(`Processing campaign ${campaignId} with ${scheduledUsers.length} scheduled users`)
      // If no scheduled users, mark campaign as completed
      if (scheduledUsers.length === 0) {
        await db.connection.db.collection('notificationcampaigns').updateOne(
          { _id: campaignId },
          { $set: { status: 'completed' } }
        );
        logger.info(`Campaign ${campaignId} completed`)
        return;
      }

      // Process users in parallel with limited concurrency
      const concurrencyLimit = 10; // Adjust based on your system capacity
      const batches = [];
      for (let i = 0; i < scheduledUsers.length; i += concurrencyLimit) {
        batches.push(scheduledUsers.slice(i, i + concurrencyLimit));
      }
      logger.info(`Batches created: ${batches.length}`)
      const allTokens = batches.flatMap(batch => batch.map(user => user.fcmToken));
     
      logger.info(`Total tokens to process: ${allTokens.length}`)
      const response = await sendPushNotification(allTokens, campaign);
      if (response?.length > 0 ) {
        for (const r of response) {
          await db.connection.db.collection('notificationcampaigns').updateOne(
            { _id: campaignId, 'targetedUsers.fcmToken': r.fcmToken, 'targetedUsers.status': 'scheduled' },
            { $set: { 
              'targetedUsers.$.status': r.success ? 'completed' : 'failed', 
              'targetedUsers.$.deliveredTime': r.success ? new Date() : undefined, 
              'targetedUsers.$.error': r.success ? undefined : 'failed to send push notification' } }
          );
        }
      }
      
      

      
    }));

    process.exit(0);
  } catch (error) {
    console.error('Error in broadcastNotification:', error);
    process.exit(1);
  }
};

broadcastNotification();