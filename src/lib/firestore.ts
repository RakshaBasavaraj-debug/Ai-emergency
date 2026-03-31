import {
  doc,
  setDoc,
  getDoc,
  collection,
  getDocs,
  deleteDoc,
  addDoc,
  serverTimestamp,
  writeBatch,
  onSnapshot,
  query,
  where,
  orderBy,
  Unsubscribe,
} from 'firebase/firestore';
import { db } from './firebase';

// ========================
// User Profile
// ========================

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  photoURL: string;
  provider: string;
  createdAt?: any;
  updatedAt?: any;
}

export const saveUserProfile = async (uid: string, data: Partial<UserProfile>) => {
  try {
    const userRef = doc(db, 'users', uid);
    const existing = await getDoc(userRef);

    if (existing.exists()) {
      // Update existing profile (merge)
      await setDoc(userRef, {
        ...data,
        updatedAt: serverTimestamp(),
      }, { merge: true });
    } else {
      // Create new profile
      await setDoc(userRef, {
        ...data,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return { error: null };
  } catch (error: any) {
    console.error('Error saving user profile:', error);
    return { error: error.message };
  }
};

export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
  try {
    const userRef = doc(db, 'users', uid);
    const snapshot = await getDoc(userRef);
    if (snapshot.exists()) {
      return snapshot.data() as UserProfile;
    }
    return null;
  } catch (error) {
    console.error('Error getting user profile:', error);
    return null;
  }
};

// ========================
// Family Members
// ========================

export interface FamilyMemberData {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  createdAt?: any;
  updatedAt?: any;
}

export const saveFamilyMember = async (uid: string, member: FamilyMemberData) => {
  try {
    const memberRef = doc(db, 'users', uid, 'familyMembers', member.id);
    await setDoc(memberRef, {
      name: member.name,
      relationship: member.relationship,
      phone: member.phone,
      updatedAt: serverTimestamp(),
    }, { merge: true });
    return { error: null };
  } catch (error: any) {
    console.error('Error saving family member:', error);
    return { error: error.message };
  }
};

export const getFamilyMembers = async (uid: string): Promise<FamilyMemberData[]> => {
  try {
    const membersRef = collection(db, 'users', uid, 'familyMembers');
    const snapshot = await getDocs(membersRef);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as FamilyMemberData[];
  } catch (error) {
    console.error('Error getting family members:', error);
    return [];
  }
};

export const deleteFamilyMemberFromDB = async (uid: string, memberId: string) => {
  try {
    const memberRef = doc(db, 'users', uid, 'familyMembers', memberId);
    await deleteDoc(memberRef);
    return { error: null };
  } catch (error: any) {
    console.error('Error deleting family member:', error);
    return { error: error.message };
  }
};

export const saveAllFamilyMembers = async (uid: string, members: FamilyMemberData[]) => {
  try {
    const batch = writeBatch(db);
    for (const member of members) {
      const memberRef = doc(db, 'users', uid, 'familyMembers', member.id);
      batch.set(memberRef, {
        name: member.name,
        relationship: member.relationship,
        phone: member.phone,
        updatedAt: serverTimestamp(),
      }, { merge: true } as any);
    }
    await batch.commit();
    return { error: null };
  } catch (error: any) {
    console.error('Error saving family members:', error);
    return { error: error.message };
  }
};

// ========================
// Ambulances
// ========================

export interface Ambulance {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  available: boolean;
  phone: string;
  vehicleNumber: string;
}

export interface AmbulanceRequest {
  id?: string;
  userId: string;
  userName: string;
  ambulanceId: string;
  ambulanceName: string;
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
  userLat: number;
  userLng: number;
  createdAt?: any;
  updatedAt?: any;
}

/**
 * Real-time listener for all available ambulances
 */
export const subscribeToAmbulances = (
  callback: (ambulances: Ambulance[]) => void
): Unsubscribe => {
  const ambulancesRef = collection(db, 'ambulances');
  // Listen to all ambulances (we'll filter in the hook for availability)
  return onSnapshot(ambulancesRef, (snapshot) => {
    const ambulances: Ambulance[] = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Ambulance[];
    callback(ambulances);
  }, (error) => {
    console.error('Error subscribing to ambulances:', error);
    callback([]);
  });
};

/**
 * Create an ambulance request in Firestore
 */
export const createAmbulanceRequest = async (
  request: Omit<AmbulanceRequest, 'id' | 'createdAt' | 'updatedAt'>
): Promise<{ id: string | null; error: string | null }> => {
  try {
    const requestsRef = collection(db, 'requests');
    const docRef = await addDoc(requestsRef, {
      ...request,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { id: docRef.id, error: null };
  } catch (error: any) {
    console.error('Error creating ambulance request:', error);
    return { id: null, error: error.message };
  }
};

/**
 * Real-time listener for a user's active requests
 */
export const subscribeToUserRequests = (
  userId: string,
  callback: (requests: AmbulanceRequest[]) => void
): Unsubscribe => {
  const requestsRef = collection(db, 'requests');
  const q = query(
    requestsRef,
    where('userId', '==', userId),
    orderBy('createdAt', 'desc')
  );
  return onSnapshot(q, (snapshot) => {
    const requests: AmbulanceRequest[] = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as AmbulanceRequest[];
    callback(requests);
  }, (error) => {
    console.error('Error subscribing to user requests:', error);
    callback([]);
  });
};

// ========================
// Emergency Alerts
// ========================

export interface EmergencyAlert {
  id?: string;
  userId: string;
  userName: string;
  location: string;
  latitude: number;
  longitude: number;
  timestamp?: any;
  status: 'sent' | 'failed';
  contactIds?: string[];
}

export const saveEmergencyAlert = async (alert: Omit<EmergencyAlert, 'id' | 'timestamp'>): Promise<{ id: string | null; error: string | null }> => {
  try {
    const alertsRef = collection(db, 'alerts');
    const docRef = await addDoc(alertsRef, {
      ...alert,
      timestamp: serverTimestamp(),
    });
    console.log('Emergency alert saved:', docRef.id);
    return { id: docRef.id, error: null };
  } catch (error: any) {
    console.error('Error saving emergency alert:', error);
    return { id: null, error: error.message };
  }
};

export const getEmergencyAlerts = async (userId: string): Promise<EmergencyAlert[]> => {
  try {
    const q = query(
      collection(db, 'alerts'),
      where('userId', '==', userId),
      orderBy('timestamp', 'desc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as EmergencyAlert[];
  } catch (error) {
    console.error('Error getting emergency alerts:', error);
    return [];
  }
};
