/**
 * Firebase Cloud Functions for ResQNet Emergency Alert System
 * 
 * DEPLOY: firebase deploy --only functions
 * 
 * SMS SETUP (optional):
 *   firebase functions:config:set twilio.sid="YOUR_SID" twilio.token="YOUR_TOKEN" twilio.phone="+1XXXXXXXXXX"
 */

const functions = require('firebase-functions');
const admin = require('firebase-admin');

admin.initializeApp();

// ============================
// Send Emergency Push Notifications
// ============================
exports.sendEmergencyAlert = functions.https.onCall(async (data, context) => {
  // Verify authentication
  if (!context.auth) {
    throw new functions.https.HttpsError(
      'unauthenticated',
      'User must be authenticated to send emergency alerts'
    );
  }

  const { deviceTokens, title, body, data: notificationData } = data;

  // Validate input
  if (!Array.isArray(deviceTokens) || deviceTokens.length === 0) {
    throw new functions.https.HttpsError(
      'invalid-argument',
      'deviceTokens must be a non-empty array'
    );
  }

  try {
    const message = {
      notification: {
        title: title || '🚨 Emergency Alert',
        body: body || 'Someone needs your help!',
      },
      data: {
        ...(notificationData || {}),
        timestamp: new Date().toISOString(),
        senderId: context.auth.uid,
      },
      tokens: deviceTokens,
    };

    const response = await admin.messaging().sendEachForMulticast(message);

    console.log('Emergency alert sent:', {
      successCount: response.successCount,
      failureCount: response.failureCount,
      totalTokens: deviceTokens.length
    });

    // Log individual failures
    if (response.failureCount > 0) {
      response.responses.forEach((resp, idx) => {
        if (!resp.success) {
          console.error(`Failed token ${idx}:`, resp.error?.message);
        }
      });
    }

    return {
      success: true,
      successCount: response.successCount,
      failureCount: response.failureCount,
      message: `Alert sent to ${response.successCount}/${deviceTokens.length} devices`
    };

  } catch (error) {
    console.error('Error sending emergency alert:', error);
    throw new functions.https.HttpsError('internal', 'Failed to send emergency alert');
  }
});

// ============================
// Send Emergency SMS (via Twilio)
// ============================
exports.sendEmergencySMS = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'Authentication required.');
  }

  const { phoneNumbers, message } = data;

  if (!phoneNumbers || phoneNumbers.length === 0) {
    throw new functions.https.HttpsError('invalid-argument', 'Phone numbers required.');
  }

  // Check if Twilio is configured
  const config = functions.config();
  if (!config.twilio?.sid || !config.twilio?.token || !config.twilio?.phone) {
    console.warn('Twilio not configured. Skipping SMS.');
    return { success: false, message: 'Twilio not configured. Set with: firebase functions:config:set twilio.sid=... twilio.token=... twilio.phone=...' };
  }

  const twilio = require('twilio')(config.twilio.sid, config.twilio.token);

  const results = await Promise.allSettled(
    phoneNumbers.map((phone) =>
      twilio.messages.create({
        body: message,
        from: config.twilio.phone,
        to: phone,
      })
    )
  );

  const successCount = results.filter((r) => r.status === 'fulfilled').length;
  const failureCount = results.filter((r) => r.status === 'rejected').length;

  console.log(`SMS: ${successCount} sent, ${failureCount} failed`);

  return { success: true, successCount, failureCount };
});