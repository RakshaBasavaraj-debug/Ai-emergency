# Firebase Deployment & Configuration Checklist

## Before You Deploy - Essential Steps

### Step 1: Deploy Firestore Security Rules (CRITICAL)
```bash
firebase deploy --only firestore:rules
```

**Why:** Without security rules, all database writes fail with "Permission denied" errors.

**Verify:**
- [ ] Go to Firebase Console
- [ ] Firestore Database > Rules tab
- [ ] You should see rules starting with `rules_version = '2';`
- [ ] NOT the default "deny all" message

---

### Step 2: Create Firestore Database
If you haven't created it yet:

1. [ ] Go to Firebase Console > Your Project
2. [ ] Left sidebar > Firestore Database
3. [ ] Click "Create Database"
4. [ ] Select "Production mode" (we have security rules)
5. [ ] Choose region closest to your users
6. [ ] Click "Create"

---

### Step 3: Deploy Cloud Functions
```bash
firebase deploy --only functions
```

This deploys the `sendEmergencyAlert` function that sends notifications to multiple devices.

**After deployment:**
- [ ] Note the function URL from the output
- [ ] Should look like: `https://us-central1-YOUR_PROJECT.cloudfunctions.net/`
- [ ] This URL is auto-used in the app code

---

### Step 4: Verify VAPID Key
The VAPID key is already set in your code:
```
BACmJZ8SUwfcNsC0QLqcaWfRoDYwRV67zGOIMD9f9tRPGzmfFfLpZP8rlcf8raf3ehNyTuBJKvaCB4X1BAtg2yg
```

**Optional - Use your own VAPID key:**
1. [ ] Firebase Console > Project Settings (gear icon)
2. [ ] Cloud Messaging tab
3. [ ] Under "Web Push certificates"
4. [ ] Click "Generate Key Pair" (or use existing)
5. [ ] Copy the key
6. [ ] Paste in `src/hooks/useFCM.ts` to replace the existing key

---

### Step 5: Verify Firebase Config
Your Firebase configuration in `src/lib/firebase.ts` should match your Firebase project:

1. [ ] Open `src/lib/firebase.ts`
2. [ ] Open Firebase Console > Project Settings
3. [ ] Compare:
   - `apiKey`
   - `projectId`
   - `messagingSenderId`
   - `appId`

Should match exactly.

---

### Step 6: Enable Authentication Methods
In Firebase Console:

1. [ ] Click "Authentication" in left sidebar
2. [ ] Click "Get Started"
3. [ ] Enable these sign-in methods:
   - [ ] Google
   - [ ] Email/Password
   - [ ] Microsoft (if you added it in code)

---

## Pre-Production Checklist

### Code
- [ ] Build succeeds: `npm run build`
- [ ] No console errors: `npm run dev` and check DevTools
- [ ] All imports are correct
- [ ] No TypeScript errors

### Firebase
- [ ] Firestore Database created
- [ ] Security rules deployed
- [ ] Cloud Functions deployed
- [ ] Authentication enabled
- [ ] VAPID key set in code

### Features
- [ ] Can sign in with Google
- [ ] Can click "Allow" on notification request
- [ ] "✅ Notifications Enabled" appears in SOS button
- [ ] Can add emergency contacts
- [ ] Contacts save to Firestore
- [ ] Can delete contacts
- [ ] Can click SOS button
- [ ] SOS sends without errors

---

## Deploy to Production

### Option A: Deploy to Firebase Hosting
```bash
# Build the app
npm run build

# Deploy everything
firebase deploy

# OR deploy just the web app
firebase deploy --only hosting
```

After deployment:
- [ ] Get your hosting URL from output
- [ ] Visit URL and test the app
- [ ] Check console for errors

### Option B: Deploy Elsewhere
If not using Firebase Hosting, just deploy the `dist/` folder to your server:

```bash
npm run build
# Upload dist/ folder to your host
```

You still need Firebase services (Firestore, Functions, Auth) in the cloud.

---

## Post-Deployment Testing

### Test 1: Sign In
- [ ] Visit production URL
- [ ] Click "Continue with Google"
- [ ] Complete Google auth flow
- [ ] See your name in header
- [ ] No console errors

### Test 2: Enable Notifications
- [ ] Should see prompt for notifications
- [ ] Click "Allow"
- [ ] Check SOS button shows "✅ Notifications Enabled"
- [ ] Check Firestore > contacts collection has a new document

### Test 3: Add Contact
- [ ] Go to Emergency tab
- [ ] Click "Add Contact"
- [ ] Add test contact: name="Test Parent", phone="1234567890"
- [ ] Click "Add Contact" button
- [ ] See "✅ Operation successful!" message
- [ ] Contact appears in list
- [ ] Check Firestore for new contact document

### Test 4: Trigger SOS
- [ ] Click "🚨 SOS Emergency" button
- [ ] Should request location (click Allow)
- [ ] Loading indicator appears
- [ ] After a few seconds: "✅ Alert Sent Successfully!"
- [ ] Check Firestore > alerts collection for new alert
- [ ] Location should be valid Google Maps URL

### Test 5 (Optional): Receive Notification
On another device that has notification permission:
- [ ] Sign in as a contact
- [ ] You should receive notification when SOS is triggered
- [ ] Click notification to open location link

---

## Environment-Specific Configuration

### Development (`npm run dev`)
```
- Hot reload enabled
- Console logging visible
- All errors shown
- Local service worker
```

### Production (`npm run build`)
```
- Minified code
- Service worker cached
- Errors logged to Sentry or similar
- HTTPS required
```

---

## Rollback Plan

If something breaks in production:

```bash
# Redeploy previous version
firebase deploy --only hosting:prod

# OR revert specific components
firebase deploy --only functions
firebase deploy --only firestore:rules
```

---

## Monitoring Data

### View Real-Time Data
1. Firebase Console > Firestore Database
2. Click on collections:
   - `contacts` - see who registered for notifications
   - `alerts` - see SOS events triggered

### Check Function Logs
```bash
firebase functions:log
```

Look for:
- Emergency alert sent count
- Any errors in notification delivery

### Monitor Errors
- [ ] Check browser console for client-side errors
- [ ] Check Cloud Logging for server-side errors
- [ ] Check Firebase Performance (if enabled)

---

## Security Verification

### Verify Security Rules Work
Test that data is protected:

1. Sign out
2. Try to open `/src/lib/firestore.ts` functions in console
3. Should get "Permission denied" errors ✅

2. Sign back in as User A
3. Query User B's contacts
4. Should return User B's data (rules allow read-all)
5. Try to modify User B's contact
6. Should be blocked ✅

---

## Performance Optimization

### Reduce Bundle Size
```bash
npm run build
# Check dist/index.html size
# Should be ~800KB gzipped
```

### Optimize Images
- Firebase uses CDN, images cached
- No image optimization needed in this version

### Optimize Functions
Current setup is fast:
- Function timeout: 60 seconds
- Memory: 256MB (default, sufficient)

Can upgrade if sending to 1000+ devices:
```
Memory: 512MB for faster execution
```

---

## Maintenance

### Regular Tasks
- [ ] Weekly: Check Firestore usage in Console
- [ ] Weekly: Review function logs for errors
- [ ] Monthly: Check security rules are still deployed
- [ ] Quarterly: Update Firebase SDK to latest version

### Update Firebase SDK
```bash
npm update firebase
npm run build
firebase deploy
```

---

## Support & Troubleshooting

If deployment fails:

1. **Check Firebase CLI version:**
   ```bash
   firebase --version
   ```
   Should be 12.0.0+

2. **Verify project selection:**
   ```bash
   firebase projects:list
   firebase use --add
   ```

3. **Check quota limits:**
   - Firebase has free tier limits
   - Check Console > Firestore > Usage tab

4. **Review logs:**
   ```bash
   firebase deploy --debug
   ```

---

## Quick Reference Commands

```bash
# Check status
firebase projects:list

# Deploy everything
firebase deploy

# Deploy just database rules
firebase deploy --only firestore:rules

# Deploy just functions
firebase deploy --only functions

# Deploy just hosting
firebase deploy --only hosting

# View function logs
firebase functions:log

# Test locally
firebase emulators:start

# Open console
firebase console

# Set project
firebase use <PROJECT_ID>
```

---

## Success Indicators

✅ When everything is working:
- Users can sign in
- Notifications work on their devices
- Contacts save to Firestore
- SOS alerts are logged
- No console errors
- Firestore shows data in real-time
- Functions run without errors

You're ready for production! 🚀