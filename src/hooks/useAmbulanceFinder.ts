import { useState, useEffect, useCallback } from 'react';
import {
  Ambulance,
  AmbulanceRequest,
  subscribeToAmbulances,
  createAmbulanceRequest,
  subscribeToUserRequests,
} from '../lib/firestore';
import { useAuth } from '../context/AuthContext';

export interface AmbulanceWithDistance extends Ambulance {
  distance: number; // km
  eta: number; // minutes
}

interface UseAmbulanceFinderReturn {
  userLocation: { lat: number; lng: number } | null;
  locationError: string | null;
  ambulances: AmbulanceWithDistance[];
  allAmbulances: AmbulanceWithDistance[];
  activeRequests: AmbulanceRequest[];
  loading: boolean;
  requesting: string | null; // ambulanceId currently being requested
  radiusKm: number;
  setRadiusKm: (r: number) => void;
  requestAmbulance: (ambulance: AmbulanceWithDistance) => Promise<{ success: boolean; error?: string }>;
  refreshLocation: () => void;
}

/**
 * Haversine formula to calculate distance between two lat/lng points in km
 */
function haversineDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth's radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return parseFloat((R * c).toFixed(2));
}

/**
 * Estimate ETA based on distance, assuming average ambulance speed of 40 km/h in city
 */
function estimateETA(distanceKm: number): number {
  const avgSpeedKmh = 40;
  return Math.max(1, Math.round((distanceKm / avgSpeedKmh) * 60));
}

export function useAmbulanceFinder(): UseAmbulanceFinderReturn {
  const { firebaseUser, userProfile } = useAuth();
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [rawAmbulances, setRawAmbulances] = useState<Ambulance[]>([]);
  const [activeRequests, setActiveRequests] = useState<AmbulanceRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [requesting, setRequesting] = useState<string | null>(null);
  const [radiusKm, setRadiusKm] = useState(5);

  // Get user location
  const refreshLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser');
      setLoading(false);
      return;
    }

    setLocationError(null);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setLocationError(null);
      },
      (error) => {
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setLocationError('Location permission denied. Please enable location access.');
            break;
          case error.POSITION_UNAVAILABLE:
            setLocationError('Location information is unavailable.');
            break;
          case error.TIMEOUT:
            setLocationError('Location request timed out.');
            break;
          default:
            setLocationError('An unknown error occurred.');
        }
        setLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 30000,
      }
    );
  }, []);

  useEffect(() => {
    refreshLocation();
  }, [refreshLocation]);

  // Subscribe to ambulances from Firestore (real-time)
  useEffect(() => {
    const unsubscribe = subscribeToAmbulances((ambulances) => {
      setRawAmbulances(ambulances);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Subscribe to user's active requests
  useEffect(() => {
    if (!firebaseUser) return;
    const unsubscribe = subscribeToUserRequests(firebaseUser.uid, (requests) => {
      setActiveRequests(requests);
    });
    return () => unsubscribe();
  }, [firebaseUser]);

  // Compute distances, filter, and sort
  const allAmbulances: AmbulanceWithDistance[] = userLocation
    ? rawAmbulances
        .filter((a) => a.available)
        .map((a) => ({
          ...a,
          distance: haversineDistance(userLocation.lat, userLocation.lng, a.latitude, a.longitude),
          eta: estimateETA(
            haversineDistance(userLocation.lat, userLocation.lng, a.latitude, a.longitude)
          ),
        }))
        .sort((a, b) => a.distance - b.distance)
    : [];

  // Filter within radius
  const ambulances = allAmbulances.filter((a) => a.distance <= radiusKm);

  // Request an ambulance
  const requestAmbulance = async (
    ambulance: AmbulanceWithDistance
  ): Promise<{ success: boolean; error?: string }> => {
    if (!firebaseUser || !userLocation) {
      return { success: false, error: 'You must be signed in with location enabled.' };
    }

    setRequesting(ambulance.id);
    try {
      const { error } = await createAmbulanceRequest({
        userId: firebaseUser.uid,
        userName: userProfile?.name || firebaseUser.displayName || 'User',
        ambulanceId: ambulance.id,
        ambulanceName: ambulance.name,
        status: 'pending',
        userLat: userLocation.lat,
        userLng: userLocation.lng,
      });

      if (error) {
        return { success: false, error };
      }
      return { success: true };
    } finally {
      setRequesting(null);
    }
  };

  return {
    userLocation,
    locationError,
    ambulances,
    allAmbulances,
    activeRequests,
    loading,
    requesting,
    radiusKm,
    setRadiusKm,
    requestAmbulance,
    refreshLocation,
  };
}
