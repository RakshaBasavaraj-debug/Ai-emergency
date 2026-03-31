import { useState, useEffect } from 'react';
import { collection, query, where, getDocs, addDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import { Contact } from './useFCM';

// Timeout wrapper to prevent infinite loading
const withTimeout = async <T,>(promise: Promise<T>, timeoutMs: number = 8000): Promise<T> => {
  const timeoutPromise = new Promise<T>((_, reject) =>
    setTimeout(() => reject(new Error('Operation timed out. Check your internet connection.')), timeoutMs)
  );
  return Promise.race([promise, timeoutPromise]);
};

export const useEmergencyContacts = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const { firebaseUser } = useAuth();

  // Fetch contacts for the logged-in user
  const fetchContacts = async () => {
    if (!firebaseUser) {
      return;
    }

    try {
      const q = query(
        collection(db, 'contacts'),
        where('userId', '==', firebaseUser.uid)
      );
      const querySnapshot = await withTimeout(getDocs(q));
      const contactsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Contact));
      setContacts(contactsData);
      console.log('Contacts fetched:', contactsData.length);
    } catch (err: any) {
      console.error('Error fetching contacts:', err);
      // Don't show error for fetch since it happens on load
    }
  };

  // Add a new contact
  const addContact = async (name: string, phone: string) => {
    if (!firebaseUser) {
      setError('User not authenticated');
      return;
    }

    setLoading(true);
    try {
      setError(null);
      await withTimeout(
        addDoc(collection(db, 'contacts'), {
          userId: firebaseUser.uid,
          name,
          phone,
          deviceToken: '',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        })
      );
      console.log('Contact added:', name);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
      setLoading(false);
      await fetchContacts(); // Refresh list
    } catch (err: any) {
      setLoading(false);
      const errorMsg = err.message || 'Failed to add contact. Try again.';
      console.error('Error adding contact:', err);
      setError(errorMsg);
    }
  };

  // Delete a contact
  const deleteContact = async (contactId: string) => {
    setLoading(true);
    try {
      setError(null);
      await withTimeout(deleteDoc(doc(db, 'contacts', contactId)));
      console.log('Contact deleted:', contactId);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
      setLoading(false);
      await fetchContacts(); // Refresh list
    } catch (err: any) {
      setLoading(false);
      const errorMsg = err.message || 'Failed to delete contact. Try again.';
      console.error('Error deleting contact:', err);
      setError(errorMsg);
    }
  };

  useEffect(() => {
    if (firebaseUser) {
      fetchContacts();
    }
  }, [firebaseUser]);

  return {
    contacts,
    loading,
    fetchContacts,
    addContact,
    deleteContact,
    error,
    success
  };
};