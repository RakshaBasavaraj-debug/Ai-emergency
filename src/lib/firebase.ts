import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, OAuthProvider } from 'firebase/auth';
import { getFirestore, disableNetwork, enableNetwork } from 'firebase/firestore';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';
import { getFunctions, connectFunctionsEmulator } from 'firebase/functions';

const firebaseConfig = {
  apiKey: "AIzaSyDsisWpZnBkAgAPbVpRFdhwMx_ygfgKFWc",
  authDomain: "ai-emergency.firebaseapp.com",
  projectId: "ai-emergency",
  storageBucket: "ai-emergency.firebasestorage.app",
  messagingSenderId: "242094528824",
  appId: "1:242094528824:web:d10a546034c281e85749cd",
  measurementId: "G-2X7KXWKL4W"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth instance
export const auth = getAuth(app);

// Firestore instance
export const db = getFirestore(app);

// Messaging instance (may not be supported in all browsers)
let messagingInstance: ReturnType<typeof getMessaging> | null = null;
try {
  messagingInstance = getMessaging(app);
} catch (e) {
  console.warn('Firebase Messaging not supported in this browser:', e);
}
export const messaging = messagingInstance;
export { getToken, onMessage };

// Functions instance
export const functions = getFunctions(app);

// Auth Providers
export const googleProvider = new GoogleAuthProvider();
googleProvider.addScope('email');
googleProvider.addScope('profile');

export const microsoftProvider = new OAuthProvider('microsoft.com');
microsoftProvider.addScope('email');
microsoftProvider.addScope('profile');

export default app;
