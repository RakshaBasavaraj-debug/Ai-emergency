# Data Saving Troubleshooting Guide

## Why Data Isn't Saving - Common Causes

### 1. **Firestore Security Rules Not Deployed** (Most Common)
**Problem:** All database writes are blocked with "Permission denied" errors.

**Fix:**
```bash
firebase deploy --only firestore:rules
```

**Verify it worked:**
1. Open Firebase Console
2. Go to Firestore Database > Rules tab
3. You should see your security rules (not the default deny rules)

---

### 2. **Not Signed In**
**Problem:** Data can't be saved because there's no authenticated `user.uid`.

**Check:**
1. Look in browser DevTools > Console
2. You should see logs like "Contact added: ParentName" or error about user not authenticated
3. Sign in first, then try again

**Fix:**
- Click "Continue with Google" or another auth method
- Wait for redirect and see your name in the header

---

### 3. **Notifications Not Enabled**
**Problem:** Notification permission denied, so device token can't be stored.

**Check:**
- In SOSButton, look for "✅ Notifications Enabled" or "⚠️ Notifications Disabled"
- If disabled, browser should have shown a permission prompt

**Fix:**
```
Approach 1: Allow from prompt
- Page should ask "Allow notifications from ai emergency?"
- Click "Allow"

Approach 2: Reset permissions (Chrome)
- Click 🔒 lock icon in address bar
- Find "Notifications" setting
- Change to "Allow"
- Refresh page
```

---

### 4. **No Firestore Database Created**
**Problem:** Firestore doesn't exist in Firebase project.

**Fix:**
1. Go to Firebase Console > Your Project
2. In left sidebar, click "Firestore Database"
3. Click "Create Database"
4. Choose "Production mode" (we have rules set up)
5. Choose location closest to users
6. Click "Create"

---

### 5. **Wrong Firebase Project**
**Problem:** App is connected to different Firebase project than where you're deploying.

**Check:**
1. Open `src/lib/firebase.ts`
2. Check the `firebaseConfig` object
3. Go to Firebase Console
4. Click Project Settings (gear icon)
5. Compare `projectId`, `messagingSenderId`, etc.

---

## How to Debug Data Saving Issues

### Step 1: Check Browser Console
Open DevTools: **F12** or **Right Click > Inspect**

Go to **Console** tab and look for:

**Good signs:**
```
✅ FCM token obtained: CfZu...
✅ Device token stored successfully: CfZu...
✅ Contact added: Parent Name
✅ Emergency alert saved: doc123
```

**Bad signs:**
```
❌ Error storing device token: Permission denied
❌ Error adding contact: undefined
❌ Error fetching contacts: [auth/operation-not-allowed]
```

### Step 2: Check Firestore Console
1. Go to Firebase Console
2. Click "Firestore Database"
3. Look for `contacts` collection
4. You should see documents with fields: `userId`, `name`, `phone`, `deviceToken`

If empty:
- Data isn't being saved
- Go back to Step 1 and check console errors

### Step 3: Check Network Requests
1. Open DevTools
2. Go to **Network** tab
3. Try to add a contact
4. Look for requests to `firestore.googleapis.com`
5. Click on request and look at Response
6. If error, you'll see the reason

### Step 4: Check Authentication
1. Open DevTools
2. Go to **Console**
3. Paste this:
```javascript
console.log(firebase.auth().currentUser)
```
4. You should see your user object with `uid`, `email`, etc.
5. If `null`, user is not signed in

---

## Quick Checklist - Data Saving Setup

- [ ] Signed in with Google or Email
- [ ] "✅ Notifications Enabled" shows in SOS section
- [ ] Console shows "Contact added:" message
- [ ] Firebase Console > Firestore shows `contacts` collection
- [ ] Documents in `contacts` have `userId` field matching your user UID
- [ ] Click "Add Contact" form appears when clicking "Add Contact" button
- [ ] After clicking "✅ Operation successful!" message appears
- [ ] Contact appears in the list below
- [ ] Firestore rules deployed: `firebase deploy --only firestore:rules`

---

## Real-Time Debugging

### Option 1: Enable Detailed Logging
Add this to `src/main.tsx` before anything else:

```typescript
if (import.meta.env.DEV) {
  window.addEventListener('error', (e) => {
    console.error('Runtime error:', e.error);
  });

  // Log all Firebase calls
  const original = console.log;
  console.log = (...args: any[]) => {
    original(...args);
    if (args[0]?.includes?.('Error') || args[0]?.includes?.('error')) {
      // Log errors more visibly
    }
  };
}
```

### Option 2: Use Firebase Emulator Suite (Advanced)
```bash
# Install Firebase tools
npm install -g firebase-tools

# Start emulator
firebase emulators:start

# This gives you a local Firestore to test with
# No need to deploy; changes are instant
```

---

## What Data Goes Where

```
contacts Collection
├── Document: {rand-id}
    ├── userId: "user-uid-123"
    ├── name: "Parent Name"
    ├── phone: "9876543210"
    ├── deviceToken: "FCM_TOKEN_..."
    ├── createdAt: timestamp
    └── updatedAt: timestamp

alerts Collection
├── Document: {alert-id}
    ├── userId: "user-uid-123"
    ├── userName: "Child Name"
    ├── location: "https://maps.google.com/?q=12.34,56.78"
    ├── latitude: 12.34
    ├── longitude: 56.78
    ├── timestamp: timestamp
    ├── status: "sent"
    └── contactIds: ["contact-1", "contact-2"]
```

---

## Security Rules - What They Allow

**Current Rules:**
- ✅ Any authenticated user can READ anything
- ✅ Users can CREATE/UPDATE/DELETE their own contacts
- ✅ Users can CREATE their own alerts
- ❌ Users CANNOT modify other users' data
- ❌ Unauthenticated users CANNOT save anything

**Test a rule:**
1. Try to add a contact without signing in → Should fail
2. Sign in → Try to add contact → Should work
3. Different account tries to see first account's contacts → Can't modify them

---

## Common Error Messages & Fixes

| Error | Cause | Fix |
|-------|-------|-----|
| `Permission denied` | Rules not deployed | `firebase deploy --only firestore:rules` |
| `PERMISSION_DENIED` | User uid mismatch | Sign in with same account |
| `Firestore Database` not found | DB not created | Create Firestore in Console |
| `undefined` errors | User not signed in | Sign in first |
| Token generation fails | VAPID key wrong | Check key in Console |
| Contact not appearing | Network issue | Check Network tab in DevTools |

---

## Testing Data Flow

### Test 1: Add and Save a Contact
```
1. Sign in
2. Click "Emergency" tab
3. Click "Add Contact" button
4. Enter name: "Test Parent"
5. Enter phone: "1234567890"
6. Click "Add Contact"
7. ✅ Should see "✅ Operation successful!"
8. Contact should appear in list
```

### Test 2: Verify in Firestore
```
1. Open Firebase Console
2. Firestore Database > contacts collection
3. Should see new document with your userID and contact details
```

### Test 3: Test Permission Restrictions
```
1. Sign in as User1
2. Copy their userId from Console
3. Open DevTools > Console
4. Change userId in another query to User2's ID
5. Try to query - should be blocked by rules
```

---

## Still Not Working?

1. **Check all console errors** - screenshot them
2. **Verify Firestore rules deployed** - go to Firestore > Rules tab
3. **Check you're signed in** - look for your name in header
4. **Check notifications enabled** - should show "✅" in SOS section
5. **Try different browser** - might be permission issue
6. **Check Firebase project ID** - matches in config?

**For more help:**
- 📱 Firefox/Chrome DevTools > Console tab
- 🔍 Firebase Console > Firestore > Rules & Data tabs
- 📋 Check Browser notification settings
