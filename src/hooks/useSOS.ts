import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Contact } from './useFCM';
import { httpsCallable } from 'firebase/functions';
import { functions } from '../lib/firebase';
import { saveEmergencyAlert } from '../lib/firestore';

interface AlertData {
  userId: string;
  location: string;
  latitude: number;
  longitude: number;
}

export const useSOS = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [stepStatus, setStepStatus] = useState<{
    location: 'pending' | 'loading' | 'success' | 'error';
    notification: 'pending' | 'loading' | 'success' | 'error';
    mapsLink: 'pending' | 'loading' | 'success' | 'error';
    alert: 'pending' | 'loading' | 'success' | 'error';
  }>({
    location: 'pending',
    notification: 'pending',
    mapsLink: 'pending',
    alert: 'pending'
  });
  const { firebaseUser, userProfile } = useAuth();

  // Get current location
  const getCurrentLocation = (): Promise<{ latitude: number; longitude: number }> => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          });
        },
        () => {
          reject(new Error('Unable to get location. Please enable location access.'));
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000,
        }
      );
    });
  };

  // Create Google Maps link
  const createMapsLink = (latitude: number, longitude: number): string => {
    return `https://www.google.com/maps?q=${latitude},${longitude}`;
  };

  // Send notification to contacts via Cloud Function
  const sendNotification = async (contacts: Contact[], locationLink: string) => {
    const deviceTokens = contacts
      .map(contact => contact.deviceToken)
      .filter(token => token && token.length > 0);

    if (deviceTokens.length === 0) {
      // No device tokens — still save the alert, just skip push notification
      console.warn('No valid device tokens found. Skipping push notification.');
      return;
    }

    try {
      // Call Firebase Cloud Function to send push notifications
      const sendAlert = httpsCallable(functions, 'sendEmergencyAlert');
      const userName = userProfile?.name || firebaseUser?.displayName || 'Someone';
      const result = await sendAlert({
        deviceTokens,
        title: '🚨 Emergency Alert',
        body: `${userName} needs help! Tap to view location`,
        data: {
          location: locationLink,
          userId: firebaseUser?.uid,
        }
      });
      console.log('Cloud Function response:', result.data);
    } catch (err: any) {
      // Cloud Function might not be deployed yet — log but don't fail the SOS
      console.warn('Cloud Function call failed (may not be deployed yet):', err.message);
    }
  };

  // Store alert in Firestore
  const storeAlert = async (alertData: AlertData, contacts: Contact[]) => {
    const userName = userProfile?.name || firebaseUser?.displayName || 'Unknown';
    const result = await saveEmergencyAlert({
      userId: alertData.userId,
      userName,
      location: alertData.location,
      latitude: alertData.latitude,
      longitude: alertData.longitude,
      status: 'sent',
      contactIds: contacts.map(c => c.id),
    });

    if (result.error) {
      throw new Error(result.error);
    }

    console.log('Alert stored successfully:', result.id);
    return result.id;
  };

  // Trigger SOS
  const triggerSOS = async (contacts: Contact[]) => {
    if (!firebaseUser) {
      setError('User not authenticated');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(false);
    setStepStatus({
      location: 'loading',
      notification: 'pending',
      mapsLink: 'pending',
      alert: 'pending'
    });

    try {
      // Step 1: Get location
      const { latitude, longitude } = await getCurrentLocation();
      setStepStatus(prev => ({ ...prev, location: 'success' }));

      // Step 2: Create Maps link
      setStepStatus(prev => ({ ...prev, mapsLink: 'loading' }));
      const locationLink = createMapsLink(latitude, longitude);
      setStepStatus(prev => ({ ...prev, mapsLink: 'success' }));

      // Step 3: Send push notification (non-blocking)
      setStepStatus(prev => ({ ...prev, notification: 'loading' }));
      await sendNotification(contacts, locationLink);
      setStepStatus(prev => ({ ...prev, notification: 'success' }));

      // Step 4: Store alert in Firestore
      setStepStatus(prev => ({ ...prev, alert: 'loading' }));
      await storeAlert(
        {
          userId: firebaseUser.uid,
          location: locationLink,
          latitude,
          longitude,
        },
        contacts
      );
      setStepStatus(prev => ({ ...prev, alert: 'success' }));

      setSuccess(true);
      setTimeout(() => setSuccess(false), 8000);
    } catch (err: any) {
      setError(err.message || 'Failed to send emergency alert');
      // Mark failed step as error
      setStepStatus(prev => {
        if (prev.location === 'loading') return { ...prev, location: 'error' };
        if (prev.mapsLink === 'loading') return { ...prev, mapsLink: 'error' };
        if (prev.notification === 'loading') return { ...prev, notification: 'error' };
        if (prev.alert === 'loading') return { ...prev, alert: 'error' };
        return prev;
      });
      console.error('SOS error:', err);
    } finally {
      setLoading(false);
    }
  };

  return {
    triggerSOS,
    loading,
    error,
    success,
    stepStatus,
    clearMessages: () => {
      setError(null);
      setSuccess(false);
    }
  };
};