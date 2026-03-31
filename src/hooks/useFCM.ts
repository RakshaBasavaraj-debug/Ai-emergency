import { useState, useEffect, useCallback } from 'react';
import { messaging, getToken, onMessage } from '../lib/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';

// VAPID key from Firebase Console > Project Settings > Cloud Messaging > Web Push certificates
const VAPID_KEY = 'BACmJZ8SUwfcNsC0QLqcaWfRoDYwRV67zGOIMD9f9tRPGzmfFfLpZP8rlcf8raf3ehNyTuBJKvaCB4X1BAtg2yg';

export interface Contact {
  id: string;
  userId: string;
  name: string;
  phone: string;
  deviceToken: string;
  createdAt: any;
}

export const useFCM = () => {
  const [token, setToken] = useState<string | null>(null);
  const [permission, setPermission] = useState<NotificationPermission>(
    typeof Notification !== 'undefined' ? Notification.permission : 'default'
  );
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const { firebaseUser } = useAuth();

  const isSupported = !!messaging && typeof Notification !== 'undefined';

  // Request notification permission and get token
  const requestPermission = useCallback(async () => {
    if (!isSupported || !messaging) {
      setError('Push notifications not supported in this browser');
      return;
    }

    try {
      const permissionResult = await Notification.requestPermission();
      setPermission(permissionResult);

      if (permissionResult === 'granted') {
        const currentToken = await getToken(messaging, {
          vapidKey: VAPID_KEY || undefined,
        });

        if (currentToken) {
          setToken(currentToken);
          console.log('FCM token obtained:', currentToken.substring(0, 20) + '...');

          // Store token in Firestore for this user
          if (firebaseUser) {
            try {
              await setDoc(
                doc(db, 'users', firebaseUser.uid),
                { deviceToken: currentToken },
                { merge: true }
              );
              console.log('Device token stored in Firestore');
              setSuccess(true);
              setError(null);
              setTimeout(() => setSuccess(false), 3000);
            } catch (err: any) {
              console.error('Error storing device token:', err);
              setError(err.message || 'Failed to store device token');
            }
          } else {
            setError('Please sign in first to enable notifications');
          }
        } else {
          setError('Failed to generate FCM token. Please check your VAPID key.');
        }
      } else {
        setError('Notification permission denied. Please enable notifications in your browser settings.');
      }
    } catch (err: any) {
      const errorMsg = err.message || 'Failed to request notification permission';
      console.error('Error getting FCM token:', err);
      setError(errorMsg);
    }
  }, [firebaseUser, isSupported]);

  // Listen for foreground messages
  useEffect(() => {
    if (!messaging) return;

    const unsubscribe = onMessage(messaging, (payload) => {
      console.log('Foreground message received:', payload);

      // Show browser notification
      if (Notification.permission === 'granted' && payload.notification) {
        new Notification(payload.notification.title || 'Emergency Alert', {
          body: payload.notification.body,
          icon: '/favicon.ico',
        });
      }
    });

    return () => unsubscribe();
  }, []);

  // Auto-request permission if user is logged in
  useEffect(() => {
    if (firebaseUser && permission === 'default') {
      // Don't auto-request, let user initiate
    }
  }, [firebaseUser, permission]);

  return {
    token,
    permission,
    requestPermission,
    error,
    success,
    isSupported,
  };
};