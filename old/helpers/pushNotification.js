import admin from 'firebase-admin';
import { readFileSync } from 'fs';
import { logger } from '../helpers/logger.js';
import Obj from 'mongoose';
const ObjectId = Obj.Types.ObjectId;
import path from 'path';

// Cache Firebase Admin initialization
let firebaseInitialized = false;

// Pre-compiled regex for color validation
const HEX_COLOR_REGEX = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/i;

// Default values as constants
const DEFAULT_COLOR = '#000000';
const DEFAULT_TITLE = 'Notification';
const DEFAULT_BODY = '';

// Initialize Firebase (cached)
function initializeFirebase() {
    if (!firebaseInitialized) {
        // const jsonFilePath = path.join(process.cwd(), process.env.FIREBASE_CREDENTIALS);
        // const jsonData = JSON.parse(readFileSync(jsonFilePath, 'utf-8'));
        const serviceAccount = JSON.parse(Buffer.from(process.env.FIREBASE_CREDENTIALS, 'base64').toString('utf8'));
        admin.initializeApp({
            credential: admin.credential.cert(serviceAccount)
        });
        firebaseInitialized = true;
    }
}

// Optimized color validation
function validateColor(color) {
    return color && HEX_COLOR_REGEX.test(color) ? color : DEFAULT_COLOR;
}

// Pre-built APNS payload
const APNS_PAYLOAD = {
    aps: {
        'mutable-content': 1
    }
};

// Pre-built Android notification config
const ANDROID_CONFIG = {
    image: null, // Will be set dynamically
    // color: null, // Will be set dynamically
    icon: 'ic_notification',
    channel_id: 'high_importance_channel'
};

export const sendPushNotification = async (fcmTokens, campaign = {}) => {
    try {
        
        // Lazy initialize Firebase
        initializeFirebase();
        const messaging = admin.messaging();
        // Prepare notification data with minimal operations
        const notificationData = {
            image: campaign.notificationImage ? `${process.env.AWS_S3_CLOUDFRONT}/${campaign.notificationImage}` : '',
            // color: validateColor(campaign.textColor),
            link: campaign.actionUrl || '',
            // backgroundColor: validateColor(campaign.backgroundColor),
            campaignName: campaign.campaignName || '',
            campaignId: campaign._id?.toString() || '',
            userId: campaign.createdBy?.toString() || ''
        };

        // Build the message payload efficiently
        const message = {
            notification: {
                title:  campaign.notificationTitle || DEFAULT_TITLE,
                body:  campaign.notificationMessage || DEFAULT_BODY,
                image: notificationData.image
            },
            data: notificationData,
            tokens: fcmTokens,
            apns: {
                payload: APNS_PAYLOAD
            },
            android: {
                notification: {
                    ...ANDROID_CONFIG,
                    image: notificationData.image,
                    // color: notificationData.color
                }
            }
        };

        const response = await admin.messaging().sendEachForMulticast(message);
        
        const successCount = response?.responses?.filter(r => r.success).length;
        const failureCount = response?.responses?.filter(r => !r.success).length;
        logger.info('Push notification sent successfully', {
            campaignId: campaign._id?.toString(),
            successCount,
            failureCount,
            totalTokens: fcmTokens.length
        });
        const enrichedResponses = response.responses.map((r, index) => ({
            ...r,
            fcmToken: fcmTokens[index],
        }));
        return enrichedResponses; 
    } catch (error) {
        
        logger.error('Error sending push notification', {
            error: error.message,
            fcmToken: fcmTokens.slice(0, 8) + '...',
            campaignId: campaign._id?.toString(),
            stack: error.stack
        });
        return false;
    }
};

export const sendSystemGeneratedPushNotification = async (fcmToken, title, body, otherData = {}) => {
    try {
        initializeFirebase();

        // Convert all values to strings (including nested objects)
        const stringifyData = (data) => {
            const result = {};
            for (const key in data) {
                if (data[key] === null || data[key] === undefined) {
                    result[key] = '';
                } else if (data[key] instanceof ObjectId) {
                    result[key] = data[key].toString();
                } else if (data[key] instanceof Date) {
                    result[key] = data[key].toISOString();
                } else if (typeof data[key] === 'object') {
                    // Stringify nested objects
                    result[key] = JSON.stringify(data[key]);
                } else {
                    // Convert all primitives to strings
                    result[key] = String(data[key]);
                }
            }
            return result;
        };

        // Ensure data is never empty
        const fcmData = Object.keys(otherData).length > 0 
            ? stringifyData(otherData)
            : { message: 'notification' };
        
        const message = {
            notification: { title, body },
            data: fcmData, // Plain object with string values
            token: fcmToken,
            apns: { payload: APNS_PAYLOAD },
            android: { notification: { ...ANDROID_CONFIG } }
        };
        
        const response = await admin.messaging().send(message);
        logger.info('Push notification sent successfully', {
            fcmToken: fcmToken.slice(0, 8) + '...'
        });
        return !!response;
    } catch(error) {
        console.log(error);
        logger.error('Error sending push notification', {
            error: error.message,
            fcmToken: fcmToken.slice(0, 8) + '...',
            stack: error.stack
        });
        return false;
    }   
}