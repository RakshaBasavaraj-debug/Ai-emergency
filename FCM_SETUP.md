# Firebase Cloud Messaging Setup Guide

## Prerequisites
1. Firebase CLI installed: `npm install -g firebase-tools`
2. Firebase project created at https://console.firebase.google.com/

## Setup Steps

### 1. Clone/Copy Firebase Configuration
Your Firebase config is already set up in `src/lib/firebase.ts`. Make sure it matches your project.

### 2. Initialize Firebase in Your Project
```bash
firebase login
firebase init
# Select your project
# Choose: Firestore, Functions, Hosting
```

### 3. Deploy Firestore Security Rules
The security rules file `firestore.rules` is ready. Deploy it:
```bash
firebase deploy --only firestore:rules
```

**Important**: Without proper security rules, data saves will fail with permission errors!

### 4. Deploy Cloud Functions
```bash
cd functions
npm install
cd ..
firebase deploy --only functions
```

Get your function URL:
```bash
firebase functions:list
```

It will look like: `https://us-central1-YOUR_PROJECT_ID.cloudfunctions.net/sendEmergencyAlert`

### 5. Update Configuration Files

#### A. Update useSOS.ts with Cloud Function URL
```bash
# Find this line in src/hooks/useSOS.ts:
// const sendAlert = httpsCallable(functions, 'sendEmergencyAlert');

# The function should already be set up, but verify it's there
```

#### B. Verify VAPID Key
The VAPID key is already set in `src/hooks/useFCM.ts`:
```
BACmJZ8SUwfcNsC0QLqcaWfRoDYwRV67zGOIMD9f9tRPGzmfFfLpZP8rlcf8raf3ehNyTuBJKvaCB4X1BAtg2yg
```

If you want to generate your own VAPID key:
1. Go to Firebase Console > Project Settings > Cloud Messaging
2. Under "Web Push certificates", click "Generate Key Pair"
3. Copy the new key to `src/hooks/useFCM.ts`

### 6. Enable Firestore Database
1. Go to Firebase Console > Firestore Database
2. Click "Create Database"
3. Start in **Production mode** (we have security rules set up)
4. Choose location closest to your users

### 7. Register Service Worker
The service worker is already registered in `src/main.tsx`. It handles background notifications.

### 8. Build and Deploy
```bash
npm run build
firebase deploy
```

---

## How the System Works

### Data Flow:
```
User Signs In
    ↓
App Requests Notification Permission
    ↓
FCM Token Generated
    ↓
Token Stored in Firestore (contacts collection)
    ↓
User Adds Emergency Contacts
    ↓
Contacts Stored in Firestore (contacts collection)
    ↓
User Triggers SOS
    ↓
Cloud Function Sends Multicast Notification
    ↓
Alert Logged in Firestore (alerts collection)
```

### Firestore Collections:

**contacts** - User's emergency contacts with device tokens
```json
{
  "userId": "uid123",
  "name": "Parent Name",
  "phone": "1234567890",
  "deviceToken": "FCM_TOKEN_HERE",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

**alerts** - SOS emergency alerts
```json
{
  "userId": "uid123",
  "userName": "User Name",
  "location": "https://maps.google.com/?q=12.34,56.78",
  "latitude": 12.34,
  "longitude": 56.78,
  "timestamp": "timestamp",
  "status": "sent",
  "contactIds": ["contactId1", "contactId2"]
}
```

---

## Troubleshooting

### Issue: Data not saving / Permission Denied errors

**Solution:**
1. Check browser console for specific error messages
2. Verify Firestore security rules are deployed:
   ```bash
   firebase deploy --only firestore:rules
   ```
3. Ensure you're signed in (check AuthContext)
4. Check Firestore in Firebase Console - look for error logs

### Issue: Notifications not received

**Causes & Solutions:**
1. **Not signed in**: Log in first
2. **Notifications not requested**: Browser will prompt on first load. Click "Allow"
3. **VAPID key wrong**: Check if key in `useFCM.ts` matches Firebase Console
4. **Service worker not registered**: Check browser DevTools > Application > Service Workers
5. **Cloud Function not deployed**: Run `firebase deploy --only functions`

**Debug Steps:**
1. Open browser DevTools (F12)
2. Go to Console tab
3. Check for error messages
4. Look for messages like "FCM token obtained:" or "Contact added:"
5. Check Firestore tab in DevTools to see if data appears

### Issue: Cloud Function errors

**Check logs:**
```bash
firebase functions:log
```

**Common errors:**
- `VAPID key invalid`: Token generation failed
- `Database not found`: Firestore not created
- `Permission denied`: Security rules issue

### Issue: Users can't see each other's contacts

**This is by design** - each user can only see and manage their own contacts. This is enforced by security rules.

---

## Testing Checklist

- [ ] Signed in with Google/Email
- [ ] Notification permission requested
- [ ] "✅ Notifications Enabled" shows in SOS button
- [ ] Can add emergency contacts
- [ ] Contacts appear in list after adding
- [ ] Can delete contacts
- [ ] Firestore shows new documents in Console
- [ ] Can click SOS button and alert is sent
- [ ] Alert notification received on test device (if permissions enabled there)
- [ ] Alert logged in Firestore "alerts" collection

---

## Security Notes

✅ **What's Protected:**
- Users can only access their own contacts
- Users can only create alerts for themselves
- Authentication required for all operations
- All data is encrypted in transit

🔒 **Security Rules Coverage:**
- Contacts: Scoped to userId
- Alerts: Can be written by user only, read by user and contacts
- Users: Private profile data

---

## Browser Requirements

- Modern browser with notification support
- HTTPS required for production
- Service Worker API support
- Local Storage support

**Tested on:**
- Chrome/Edge 80+
- Firefox 75+
- Safari 14+ (limited notification support)
- Opera 67+

---

## Next Steps

1. ✅ Deploy Firestore rules
2. ✅ Deploy Cloud Functions
3. ✅ Test locally with `npm run dev`
4. ✅ Create test accounts and test flow
5. ✅ Deploy to production with `firebase deploy`

Questions? Check the browser console for detailed error messages!