import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useAuth } from './context/AuthContext';
import { signInWithGoogle, signInWithMicrosoft, signInWithEmail, signUpWithEmail, signOut } from './lib/auth';
import { saveUserProfile } from './lib/firestore';
import ChatBot from './components/ChatBot';
import { getFamilyMembers, saveFamilyMember, deleteFamilyMemberFromDB } from './lib/firestore';
import AmbulanceList from './components/AmbulanceList';
import EmergencyContacts from './components/EmergencyContacts';
import SOSButton from './components/SOSButton';
import { useFCM } from './hooks/useFCM';

// Fix for default markers in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface Hospital {
  id: number;
  name: string;
  address: string;
  lat: number;
  lng: number;
  icu: number;
  ventilators: number;
  trauma: number;
  cardiac: number;
  phone: string;
  distance?: number;
  eta?: number;
}

interface FamilyMember {
  id: string;
  name: string;
  relationship: string;
  phone: string;
}

const hospitalsData: Hospital[] = [
  { id: 1, name: 'Manipal Hospital', address: '98, HAL 2nd Stage, Indiranagar', lat: 12.9716, lng: 77.5946, icu: 25, ventilators: 15, trauma: 10, cardiac: 20, phone: '080-25023456' },
  { id: 2, name: 'Fortis Hospital', address: '154, Bellandur, Outer Ring Road', lat: 12.9698, lng: 77.7499, icu: 30, ventilators: 20, trauma: 15, cardiac: 25, phone: '080-66214444' },
  { id: 3, name: 'Apollo Hospital', address: '21, Greams Lane, Off Greams Road', lat: 13.0569, lng: 80.2707, icu: 40, ventilators: 30, trauma: 20, cardiac: 35, phone: '044-28290000' },
  { id: 4, name: 'Narayana Health City', address: '258, Bommasandra Industrial Area', lat: 12.8416, lng: 77.6953, icu: 50, ventilators: 35, trauma: 25, cardiac: 45, phone: '080-71222222' },
  { id: 5, name: 'Columbia Asia Hospital', address: '25/2, Outer Ring Road, Sarjapur', lat: 12.9165, lng: 77.7131, icu: 20, ventilators: 12, trauma: 8, cardiac: 15, phone: '080-67066666' },
  { id: 6, name: "St. John's Medical College Hospital", address: 'Sarjapur Road', lat: 12.9352, lng: 77.6245, icu: 35, ventilators: 25, trauma: 18, cardiac: 30, phone: '080-22065777' },
  { id: 7, name: 'Sakra World Hospital', address: 'Devarabeesanahalli, Varthur', lat: 12.9591, lng: 77.7499, icu: 45, ventilators: 30, trauma: 22, cardiac: 40, phone: '080-68171000' },
  { id: 8, name: 'Max Super Speciality Hospital', address: '1, Press Enclave Road, Saket', lat: 12.9116, lng: 77.5847, icu: 38, ventilators: 28, trauma: 20, cardiac: 35, phone: '080-66206666' },
  { id: 9, name: 'Aster CMI Hospital', address: '43/2, Hebbal, NH 7', lat: 13.0358, lng: 77.5970, icu: 32, ventilators: 22, trauma: 16, cardiac: 28, phone: '080-67171717' },
  { id: 10, name: 'BGS Gleneagles Global Hospital', address: 'Kengeri, Outer Ring Road', lat: 12.9081, lng: 77.4860, icu: 28, ventilators: 18, trauma: 14, cardiac: 24, phone: '080-67161616' },
];

// ========================================
// Google SVG Icon
// ========================================
const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 48 48">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
  </svg>
);

// ========================================
// Microsoft SVG Icon
// ========================================
const MicrosoftIcon = () => (
  <svg width="20" height="20" viewBox="0 0 23 23">
    <rect x="1" y="1" width="10" height="10" fill="#f25022"/>
    <rect x="12" y="1" width="10" height="10" fill="#7fba00"/>
    <rect x="1" y="12" width="10" height="10" fill="#00a4ef"/>
    <rect x="12" y="12" width="10" height="10" fill="#ffb900"/>
  </svg>
);

// ========================================
// Loading Spinner Component
// ========================================
const LoadingScreen = () => (
  <div className="min-h-screen bg-gradient-to-br from-red-500 via-red-600 to-orange-500 flex items-center justify-center">
    <div className="text-center">
      <div className="relative mb-8">
        <div className="w-20 h-20 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-white text-2xl font-bold">R</span>
        </div>
      </div>
      <h2 className="text-white text-2xl font-bold mb-2">ResQAI</h2>
      <p className="text-white/70">Loading your safety network...</p>
    </div>
  </div>
);

export default function App() {
  const { firebaseUser, userProfile, loading } = useAuth();
  // Initialize FCM at app level for foreground message handling
  // Individual components (SOSButton, etc.) use their own useFCM instances
  void useFCM();

  const [activeTab, setActiveTab] = useState<'dashboard' | 'hospitals' | 'ambulances' | 'emergency' | 'firstaid' | 'family'>('dashboard');
  const [location, setLocation] = useState({ lat: 12.9716, lng: 77.5946, accuracy: 0 as number, address: '' });
  const [isTracking, setIsTracking] = useState(false);
  const [nearbyHospitals, setNearbyHospitals] = useState<Hospital[]>([]);
  const [dispatchStatus, setDispatchStatus] = useState<'idle' | 'dispatched' | 'arriving' | 'arrived'>('idle');
  const [dispatchedHospital, setDispatchedHospital] = useState<Hospital | null>(null);
  const [dispatchEta, setDispatchEta] = useState<number | null>(null);
  const [dispatchStartedAt, setDispatchStartedAt] = useState<number | null>(null);
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);
  const [healthMetrics, setHealthMetrics] = useState({
    age: 30,
    bloodGroup: 'O+',
    bloodPressure: '120/80',
    permanentAddress: 'N/A',
  });
  const [healthForm, setHealthForm] = useState({
    age: '30',
    bloodGroup: 'O+',
    bloodPressure: '120/80',
    permanentAddress: '',
  });
  const [isEditingHealth, setIsEditingHealth] = useState(false);
  const [emergencyActive, setEmergencyActive] = useState(false);
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([]);
  const [showAddFamily, setShowAddFamily] = useState(false);
  const [newFamilyMember, setNewFamilyMember] = useState({ name: '', relationship: 'Father', phone: '' });
  const [editingFamilyId, setEditingFamilyId] = useState<string | null>(null);
  const mapRef = useRef<any>(null);

  // Auth form state
  const [isLogin, setIsLogin] = useState(true);
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [showEmailForm, setShowEmailForm] = useState(false);

  const isLoggedIn = !!firebaseUser;

  // Load family members from Firestore when user logs in
  useEffect(() => {
    if (firebaseUser) {
      loadFamilyMembers();
      startLocationTracking();
      // Keep current manual health values; no auto update.
    }
  }, [firebaseUser]);

  useEffect(() => {
    if (location.lat && location.lng) {
      updateNearbyHospitals();
    }
  }, [location]);

  useEffect(() => {
    if (!dispatchStartedAt || dispatchEta === null) {
      setTimeRemaining(null);
      return;
    }

    const interval = setInterval(() => {
      const elapsedMinutes = (Date.now() - dispatchStartedAt) / 60000;
      const remaining = Math.max(0, Math.ceil(dispatchEta - elapsedMinutes));
      setTimeRemaining(remaining);
      if (remaining === 0) {
        setDispatchStatus('arrived');
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [dispatchStartedAt, dispatchEta]);

  // Load family members from Firestore
  const loadFamilyMembers = async () => {
    if (!firebaseUser) return;
    const members = await getFamilyMembers(firebaseUser.uid);
    setFamilyMembers(members.map(m => ({
      id: m.id,
      name: m.name,
      relationship: m.relationship,
      phone: m.phone,
    })));
  };

  const startLocationTracking = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser');
      return;
    }

    setIsTracking(true);
    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy,
          address: '',
        });
        reverseGeocode(position.coords.latitude, position.coords.longitude);
      },
      (error) => {
        console.error('Location error:', error);
        setIsTracking(false);
      },
      {
        enableHighAccuracy: true,
        maximumAge: 30000,
        timeout: 27000,
      }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  };

  const reverseGeocode = async (lat: number, lng: number) => {
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`);
      const data = await response.json();
      setLocation(prev => ({ ...prev, address: (data.display_name as string) || '' }));
    } catch (error) {
      console.error('Reverse geocoding error:', error);
    }
  };

  const updateNearbyHospitals = () => {
    const sorted = [...hospitalsData].map(hospital => ({
      ...hospital,
      distance: calculateDistance(location.lat, location.lng, hospital.lat, hospital.lng),
      eta: Math.round(calculateDistance(location.lat, location.lng, hospital.lat, hospital.lng) * 2),
    })).sort((a, b) => (a.distance || 0) - (b.distance || 0));
    setNearbyHospitals(sorted);
  };

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return parseFloat((R * c).toFixed(2));
  };

  const updateHealthMetrics = () => {
    // Manual values only: no auto updates for health details.
    setHealthMetrics(prev => ({ ...prev }));
  };
  // ========================================
  // Auth Handlers
  // ========================================

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);

    if (isLogin) {
      const { error } = await signInWithEmail(authForm.email, authForm.password);
      if (error) setAuthError(error);
    } else {
      const { user, error } = await signUpWithEmail(authForm.email, authForm.password, authForm.name);
      if (error) {
        setAuthError(error);
      } else if (user) {
        // Save additional profile info to Firestore
        await saveUserProfile(user.uid, {
          name: authForm.name,
          email: authForm.email,
          phone: authForm.phone,
          photoURL: '',
          provider: 'email',
        });
      }
    }
    setAuthLoading(false);
  };

  const handleGoogleLogin = async () => {
    setAuthError('');
    setAuthLoading(true);
    const { error } = await signInWithGoogle();
    if (error) setAuthError(error);
    setAuthLoading(false);
  };

  const handleMicrosoftLogin = async () => {
    setAuthError('');
    setAuthLoading(true);
    const { error } = await signInWithMicrosoft();
    if (error) setAuthError(error);
    setAuthLoading(false);
  };

  const handleLogout = async () => {
    await signOut();
    setFamilyMembers([]);
  };

  const handleEmergency = () => {
    setEmergencyActive(true);
    setTimeout(() => setEmergencyActive(false), 5000);
    alert(`Emergency Alert Sent!\n\nLocation: ${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}\nNearby Hospital: ${nearbyHospitals[0]?.name}\nFamily members notified.`);
  };

  const callNearbyAmbulance = (hospital?: Hospital) => {
    const target = hospital || nearbyHospitals[0];
    if (!target) {
      alert('No nearby hospital available for ambulance dispatch. Please refresh location or hospital data.');
      return;
    }

    const confirmCall = window.confirm(`Dispatch ambulance from ${target.name} now?`);
    if (!confirmCall) return;

    const emergencyNumber = '108';
    const estimatedETA = target.distance ? Math.max(3, Math.round(target.distance * 1.8)) : Math.floor(Math.random() * 6) + 4;

    setDispatchedHospital(target);
    setDispatchStatus('dispatched');
    setDispatchEta(estimatedETA);
    setDispatchStartedAt(Date.now());
    setTimeRemaining(estimatedETA);

    // Simulate status updates for UI, real backend should update this from server
    setTimeout(() => setDispatchStatus('arriving'), 10000);
    setTimeout(() => setDispatchStatus('arrived'), 20000);

    window.location.href = `tel:${emergencyNumber}`;
  };

  const showMapDirection = (hospital: Hospital) => {
    if (mapRef.current?.flyTo) {
      mapRef.current.flyTo([hospital.lat, hospital.lng], 15, { duration: 1.2 });
    }

    const origin = `${location.lat},${location.lng}`;
    const destination = `${hospital.lat},${hospital.lng}`;
    const mapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&travelmode=driving`;

    window.open(mapsUrl, '_blank');
  };

  const isValidIndianPhone = (phone: string): boolean => {
    const cleanedPhone = phone.replace(/\D/g, '');
    return cleanedPhone.length === 10 && /^[6-9]/.test(cleanedPhone);
  };

  const callFamilyMember = (phone: string) => {
    if (!isValidIndianPhone(phone)) {
      alert('Invalid phone number format');
      return;
    }
    const confirmCall = window.confirm(`Call ${phone}?`);
    if (confirmCall) {
      window.location.href = `tel:${phone}`;
    }
  };

  const shareLocationViaSMS = (phone: string, memberName: string) => {
    if (!isValidIndianPhone(phone)) {
      alert('Invalid phone number format');
      return;
    }
    const mapsLink = `https://maps.google.com/?q=${location.lat},${location.lng}`;
    const message = `I'm currently at: ${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}. Address: ${location.address || 'Location'}\n\nView on map: ${mapsLink}`;
    const encodedMessage = encodeURIComponent(message);
    
    const confirmShare = window.confirm(`Share location with ${memberName} via SMS?`);
    if (confirmShare) {
      window.location.href = `sms:${phone}?body=${encodedMessage}`;
    }
  };

  const addFamilyMember = async () => {
    if (!newFamilyMember.name.trim()) {
      alert('Please enter a full name');
      return;
    }
    if (!isValidIndianPhone(newFamilyMember.phone)) {
      alert('Please enter a valid 10-digit Indian phone number');
      return;
    }
    if (newFamilyMember.name && newFamilyMember.phone && firebaseUser) {
      if (editingFamilyId) {
        const updated = familyMembers.map(m => m.id === editingFamilyId ? { ...newFamilyMember, id: editingFamilyId } : m);
        setFamilyMembers(updated);
        // Save to Firestore
        await saveFamilyMember(firebaseUser.uid, { ...newFamilyMember, id: editingFamilyId });
        setEditingFamilyId(null);
      } else {
        const id = Date.now().toString();
        const member = { ...newFamilyMember, id };
        setFamilyMembers([...familyMembers, member]);
        // Save to Firestore
        await saveFamilyMember(firebaseUser.uid, member);
      }
      setNewFamilyMember({ name: '', relationship: 'Father', phone: '' });
      setShowAddFamily(false);
    }
  };

  const editFamilyMember = (member: FamilyMember) => {
    setNewFamilyMember({ name: member.name, relationship: member.relationship, phone: member.phone });
    setEditingFamilyId(member.id);
    setShowAddFamily(true);
  };

  const deleteFamilyMember = async (id: string) => {
    if (confirm('Are you sure you want to delete this family member?')) {
      setFamilyMembers(familyMembers.filter(m => m.id !== id));
      if (firebaseUser) {
        await deleteFamilyMemberFromDB(firebaseUser.uid, id);
      }
    }
  };

  // ========================================
  // Loading State
  // ========================================
  if (loading) {
    return <LoadingScreen />;
  }

  // ========================================
  // Login / Register Screen
  // ========================================
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-500 via-red-600 to-orange-500 flex items-center justify-center p-4" style={{ fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif" }}>
        {/* Animated background elements */}
        <div style={{ position: 'fixed', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
          <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '300px', height: '300px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)', animation: 'float 8s ease-in-out infinite' }}></div>
          <div style={{ position: 'absolute', bottom: '-15%', left: '-10%', width: '400px', height: '400px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)', animation: 'float 12s ease-in-out infinite reverse' }}></div>
          <div style={{ position: 'absolute', top: '40%', left: '50%', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(255,255,255,0.03)', animation: 'float 10s ease-in-out infinite 2s' }}></div>
        </div>

        <style>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px) scale(1); }
            50% { transform: translateY(-30px) scale(1.05); }
          }
          @keyframes slideUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes pulse-ring {
            0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(255,255,255,0.4); }
            70% { transform: scale(1); box-shadow: 0 0 0 15px rgba(255,255,255,0); }
            100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(255,255,255,0); }
          }
          .landing-card {
            animation: slideUp 0.6s ease-out;
          }
          .feature-item {
            animation: fadeIn 0.5s ease-out backwards;
          }
          .google-btn-landing:hover {
            transform: translateY(-2px);
            box-shadow: 0 12px 40px rgba(0,0,0,0.15);
          }
          .google-btn-landing:active {
            transform: translateY(0);
          }
          .email-section {
            animation: slideUp 0.4s ease-out;
          }
        `}</style>

        <div className="landing-card" style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: '440px' }}>
          <div style={{
            background: 'rgba(255,255,255,0.95)',
            backdropFilter: 'blur(20px)',
            borderRadius: '28px',
            boxShadow: '0 25px 80px rgba(0,0,0,0.15), 0 0 0 1px rgba(255,255,255,0.2)',
            padding: showEmailForm ? '36px 32px' : '48px 32px',
            overflow: 'hidden',
            position: 'relative' as const,
            transition: 'padding 0.3s ease',
          }}>
            {/* Decorative corner accents */}
            <div style={{ position: 'absolute', top: 0, right: 0, width: '120px', height: '120px', background: 'linear-gradient(135deg, rgba(239,68,68,0.08), transparent)', borderRadius: '0 28px 0 120px' }}></div>
            <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100px', height: '100px', background: 'linear-gradient(315deg, rgba(249,115,22,0.08), transparent)', borderRadius: '0 100px 0 28px' }}></div>

            <div style={{ position: 'relative', zIndex: 10 }}>
              {/* Logo */}
              <div style={{ textAlign: 'center', marginBottom: showEmailForm ? '24px' : '36px', transition: 'margin 0.3s ease' }}>
                <div style={{
                  width: '72px', height: '72px',
                  background: 'linear-gradient(135deg, #ef4444, #f97316)',
                  borderRadius: '20px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 16px',
                  boxShadow: '0 8px 32px rgba(239,68,68,0.3)',
                  transform: 'rotate(3deg)',
                  transition: 'transform 0.3s ease',
                  cursor: 'default',
                  animation: 'pulse-ring 3s ease-in-out infinite',
                }}>
                  <span style={{ color: 'white', fontSize: '36px', fontWeight: 800 }}>R</span>
                </div>
                <h1 style={{
                  fontSize: '32px', fontWeight: 800,
                  background: 'linear-gradient(135deg, #dc2626, #ea580c)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                  marginBottom: '8px', letterSpacing: '-0.5px',
                }}>ResQAI</h1>
                <p style={{ color: '#9ca3af', fontSize: '14px', lineHeight: '1.5' }}>
                  AI Emergency Response & Life-Saving Network
                </p>
              </div>

              {/* Error Message */}
              {authError && (
                <div style={{
                  background: '#fef2f2', border: '1px solid #fecaca', color: '#b91c1c',
                  padding: '12px 16px', borderRadius: '14px', marginBottom: '16px',
                  fontSize: '13px', display: 'flex', alignItems: 'flex-start', gap: '8px',
                  animation: 'slideUp 0.3s ease-out',
                }}>
                  <svg style={{ width: '18px', height: '18px', flexShrink: 0, marginTop: '1px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{authError}</span>
                </div>
              )}

              {/* Feature highlights - only show when email form is hidden */}
              {!showEmailForm && (
                <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginBottom: '32px' }}>
                  {[
                    { icon: '🏥', label: 'Find Hospitals' },
                    { icon: '🚨', label: 'SOS Alert' },
                    { icon: '🩹', label: 'First Aid' },
                  ].map((item, i) => (
                    <div key={i} className="feature-item" style={{
                      textAlign: 'center', animationDelay: `${0.2 + i * 0.1}s`,
                    }}>
                      <div style={{
                        fontSize: '24px', marginBottom: '4px',
                        background: 'rgba(239,68,68,0.08)', borderRadius: '12px',
                        width: '48px', height: '48px',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        margin: '0 auto 6px',
                      }}>{item.icon}</div>
                      <span style={{ fontSize: '11px', color: '#6b7280', fontWeight: 500 }}>{item.label}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* ===== PRIMARY: Google Sign-In Button ===== */}
              <button
                id="google-signin-btn"
                onClick={handleGoogleLogin}
                disabled={authLoading}
                className="google-btn-landing"
                style={{
                  width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px',
                  background: 'white', border: '2px solid #e5e7eb',
                  color: '#1f2937', padding: '16px 24px', borderRadius: '16px',
                  fontSize: '16px', fontWeight: 600, cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
                  opacity: authLoading ? 0.6 : 1,
                  marginBottom: '12px',
                }}
              >
                {authLoading ? (
                  <>
                    <div style={{ width: '20px', height: '20px', border: '2px solid #ddd', borderTopColor: '#ef4444', borderRadius: '50%', animation: 'spin 0.6s linear infinite' }}></div>
                    Signing in...
                  </>
                ) : (
                  <>
                    <GoogleIcon />
                    Continue with Google
                  </>
                )}
              </button>

              {/* Microsoft button */}
              <button
                id="microsoft-signin-btn"
                onClick={handleMicrosoftLogin}
                disabled={authLoading}
                className="google-btn-landing"
                style={{
                  width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px',
                  background: 'white', border: '2px solid #e5e7eb',
                  color: '#1f2937', padding: '14px 24px', borderRadius: '16px',
                  fontSize: '15px', fontWeight: 600, cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                  opacity: authLoading ? 0.6 : 1,
                  marginBottom: '20px',
                }}
              >
                <MicrosoftIcon />
                Continue with Microsoft
              </button>

              {/* ===== Toggle to show email form ===== */}
              {!showEmailForm ? (
                <div style={{ textAlign: 'center' }}>
                  <button
                    id="show-email-form-btn"
                    onClick={() => setShowEmailForm(true)}
                    style={{
                      background: 'none', border: 'none', color: '#9ca3af',
                      fontSize: '13px', cursor: 'pointer', padding: '8px 16px',
                      transition: 'color 0.2s ease', fontWeight: 500,
                    }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#ef4444')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#9ca3af')}
                  >
                    or sign in with email →
                  </button>
                </div>
              ) : (
                <div className="email-section">
                  {/* Divider */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                    <div style={{ flex: 1, height: '1px', background: '#e5e7eb' }}></div>
                    <span style={{ fontSize: '12px', color: '#9ca3af', fontWeight: 500 }}>or continue with email</span>
                    <div style={{ flex: 1, height: '1px', background: '#e5e7eb' }}></div>
                  </div>

                  {/* Email/Password Form */}
                  <form onSubmit={handleEmailAuth} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {!isLogin && (
                      <div style={{ position: 'relative' }}>
                        <svg style={{ width: '18px', height: '18px', color: '#9ca3af', position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <input
                          id="register-name"
                          type="text"
                          placeholder="Full Name"
                          style={{
                            width: '100%', paddingLeft: '44px', paddingRight: '16px', padding: '14px 16px 14px 44px',
                            border: '2px solid #e5e7eb', borderRadius: '14px', fontSize: '14px',
                            outline: 'none', transition: 'border-color 0.2s, box-shadow 0.2s',
                            boxSizing: 'border-box' as const,
                          }}
                          onFocus={e => { e.target.style.borderColor = '#ef4444'; e.target.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.1)'; }}
                          onBlur={e => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
                          value={authForm.name}
                          onChange={e => setAuthForm({ ...authForm, name: e.target.value })}
                          required
                        />
                      </div>
                    )}
                    <div style={{ position: 'relative' }}>
                      <svg style={{ width: '18px', height: '18px', color: '#9ca3af', position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <input
                        id="email-input"
                        type="email"
                        placeholder="Email"
                        style={{
                          width: '100%', padding: '14px 16px 14px 44px',
                          border: '2px solid #e5e7eb', borderRadius: '14px', fontSize: '14px',
                          outline: 'none', transition: 'border-color 0.2s, box-shadow 0.2s',
                          boxSizing: 'border-box' as const,
                        }}
                        onFocus={e => { e.target.style.borderColor = '#ef4444'; e.target.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.1)'; }}
                        onBlur={e => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
                        value={authForm.email}
                        onChange={e => setAuthForm({ ...authForm, email: e.target.value })}
                        required
                      />
                    </div>
                    {!isLogin && (
                      <div style={{ position: 'relative' }}>
                        <svg style={{ width: '18px', height: '18px', color: '#9ca3af', position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        <input
                          id="register-phone"
                          type="text"
                          placeholder="Phone Number"
                          style={{
                            width: '100%', padding: '14px 16px 14px 44px',
                            border: '2px solid #e5e7eb', borderRadius: '14px', fontSize: '14px',
                            outline: 'none', transition: 'border-color 0.2s, box-shadow 0.2s',
                            boxSizing: 'border-box' as const,
                          }}
                          onFocus={e => { e.target.style.borderColor = '#ef4444'; e.target.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.1)'; }}
                          onBlur={e => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
                          value={authForm.phone}
                          onChange={e => setAuthForm({ ...authForm, phone: e.target.value })}
                        />
                      </div>
                    )}
                    <div style={{ position: 'relative' }}>
                      <svg style={{ width: '18px', height: '18px', color: '#9ca3af', position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                      <input
                        id="password-input"
                        type="password"
                        placeholder="Password"
                        style={{
                          width: '100%', padding: '14px 16px 14px 44px',
                          border: '2px solid #e5e7eb', borderRadius: '14px', fontSize: '14px',
                          outline: 'none', transition: 'border-color 0.2s, box-shadow 0.2s',
                          boxSizing: 'border-box' as const,
                        }}
                        onFocus={e => { e.target.style.borderColor = '#ef4444'; e.target.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.1)'; }}
                        onBlur={e => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
                        value={authForm.password}
                        onChange={e => setAuthForm({ ...authForm, password: e.target.value })}
                        required
                      />
                    </div>
                    <button
                      id="email-auth-submit"
                      type="submit"
                      disabled={authLoading}
                      style={{
                        width: '100%', padding: '14px',
                        background: 'linear-gradient(135deg, #dc2626, #ea580c)',
                        color: 'white', border: 'none', borderRadius: '14px',
                        fontSize: '15px', fontWeight: 600, cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        boxShadow: '0 4px 16px rgba(239,68,68,0.3)',
                        opacity: authLoading ? 0.6 : 1,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                      }}
                    >
                      {authLoading ? (
                        <>
                          <div style={{ width: '18px', height: '18px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.6s linear infinite' }}></div>
                          Processing...
                        </>
                      ) : (
                        isLogin ? 'Sign In' : 'Create Account'
                      )}
                    </button>
                  </form>

                  {/* Toggle Login/Register */}
                  <p style={{ textAlign: 'center', marginTop: '16px', color: '#6b7280', fontSize: '13px' }}>
                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                    <button
                      id="toggle-auth-mode"
                      onClick={() => { setIsLogin(!isLogin); setAuthError(''); }}
                      style={{ background: 'none', border: 'none', color: '#ef4444', fontWeight: 600, cursor: 'pointer', textDecoration: 'none', fontSize: '13px' }}
                      onMouseEnter={e => (e.currentTarget.style.textDecoration = 'underline')}
                      onMouseLeave={e => (e.currentTarget.style.textDecoration = 'none')}
                    >
                      {isLogin ? 'Create one' : 'Sign in'}
                    </button>
                  </p>

                  {/* Back to social login */}
                  <div style={{ textAlign: 'center', marginTop: '8px' }}>
                    <button
                      id="back-to-social-btn"
                      onClick={() => { setShowEmailForm(false); setAuthError(''); }}
                      style={{
                        background: 'none', border: 'none', color: '#9ca3af',
                        fontSize: '12px', cursor: 'pointer', padding: '4px 12px',
                        transition: 'color 0.2s ease',
                      }}
                      onMouseEnter={e => (e.currentTarget.style.color = '#6b7280')}
                      onMouseLeave={e => (e.currentTarget.style.color = '#9ca3af')}
                    >
                      ← Back
                    </button>
                  </div>
                </div>
              )}

              {/* Security Note */}
              <div style={{
                marginTop: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                color: '#b0b0b0', fontSize: '11px',
              }}>
                <svg style={{ width: '14px', height: '14px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span>Your data is encrypted and secure</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ========================================
  // Main App (After Login)
  // ========================================
  const displayName = userProfile?.name || firebaseUser?.displayName || 'User';
  const displayEmail = userProfile?.email || firebaseUser?.email || '';
  const displayPhoto = userProfile?.photoURL || firebaseUser?.photoURL || '';

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center shadow-md">
                <span className="text-white text-2xl font-bold">R</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">ResQAI</h1>
                <p className="text-sm text-gray-500">AI Emergency Response</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right hidden sm:block">
                <div className="flex items-center gap-2 justify-end">
                  {displayPhoto && (
                    <img src={displayPhoto} alt="" className="w-8 h-8 rounded-full border-2 border-red-200" referrerPolicy="no-referrer" />
                  )}
                  <p className="font-semibold text-gray-800">{displayName}</p>
                </div>
                <p className="text-sm text-gray-500">{displayEmail}</p>
                <div className="mt-1">
                  <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                    <svg className="mr-1 h-3 w-3" fill="currentColor" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3" /></svg>
                    Signed in
                  </span>
                </div>
              </div>
              <button
                id="logout-btn"
                onClick={handleLogout}
                className="bg-gray-100 text-gray-600 px-4 py-2 rounded-lg font-medium hover:bg-red-50 hover:text-red-600 transition-all duration-200 flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <nav className="bg-white shadow-md sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex space-x-1 overflow-x-auto py-2">
            {['dashboard', 'hospitals', 'ambulances', 'emergency', 'firstaid', 'family'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-6 py-3 font-semibold whitespace-nowrap transition-all ${
                  activeTab === tab
                    ? 'bg-red-600 text-white rounded-lg'
                    : 'text-gray-600 hover:bg-gray-100 rounded-lg'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center gap-4">
                {displayPhoto && (
                  <img src={displayPhoto} alt="" className="w-16 h-16 rounded-full border-4 border-white/30 shadow-lg" referrerPolicy="no-referrer" />
                )}
                <div>
                  <h2 className="text-3xl font-bold mb-1">Welcome, {displayName}!</h2>
                  <p className="text-red-100">Your safety is our priority. Stay connected.</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <svg className="w-6 h-6 mr-2 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Current Location
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-500">Coordinates</p>
                  <p className="font-mono font-semibold text-gray-800">{location.lat.toFixed(6)}, {location.lng.toFixed(6)}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-500">Accuracy</p>
                  <p className="font-semibold text-gray-800">±{Math.round(location.accuracy)} meters</p>
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <div className={`w-3 h-3 rounded-full mr-2 ${isTracking ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
                <p className="text-sm text-gray-600">{isTracking ? 'Live Location Tracking Active' : 'Location Tracking Paused'}</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-800 flex items-center">
                  <svg className="w-6 h-6 mr-2 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 13a4 4 0 014-4h10a4 4 0 014 4v5a3 3 0 01-3 3H6a3 3 0 01-3-3v-5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 0l2-2m-2 2l-2-2" />
                  </svg>
                  Health Details
                </h3>
                {!isEditingHealth ? (
                  <button onClick={() => setIsEditingHealth(true)} className="text-sm px-3 py-1 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200">
                    Edit
                  </button>
                ) : null}
              </div>

              {isEditingHealth ? (
                <form onSubmit={(e) => {
                  e.preventDefault();
                  setHealthMetrics({
                    age: Number(healthForm.age) || healthMetrics.age,
                    bloodGroup: healthForm.bloodGroup || healthMetrics.bloodGroup,
                    bloodPressure: healthForm.bloodPressure || healthMetrics.bloodPressure,
                    permanentAddress: healthForm.permanentAddress || healthMetrics.permanentAddress,
                  });
                  setIsEditingHealth(false);
                }}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700">Age</label>
                      <input
                        type="number"
                        min={0}
                        max={150}
                        value={healthForm.age}
                        onChange={e => setHealthForm({ ...healthForm, age: e.target.value })}
                        className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">Blood Group</label>
                      <input
                        type="text"
                        value={healthForm.bloodGroup}
                        onChange={e => setHealthForm({ ...healthForm, bloodGroup: e.target.value })}
                        placeholder="A+ / O-"
                        className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">Blood Pressure</label>
                      <input
                        type="text"
                        value={healthForm.bloodPressure}
                        onChange={e => setHealthForm({ ...healthForm, bloodPressure: e.target.value })}
                        placeholder="120/80"
                        className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">Permanent Address</label>
                      <input
                        type="text"
                        value={healthForm.permanentAddress}
                        onChange={e => setHealthForm({ ...healthForm, permanentAddress: e.target.value })}
                        placeholder="Your address"
                        className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <button type="submit" className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">Save</button>
                    <button type="button" onClick={() => { setIsEditingHealth(false); setHealthForm({
                      age: String(healthMetrics.age),
                      bloodGroup: healthMetrics.bloodGroup,
                      bloodPressure: healthMetrics.bloodPressure,
                      permanentAddress: healthMetrics.permanentAddress,
                    }); }} className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300">Cancel</button>
                  </div>
                </form>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-blue-50 rounded-lg p-4 text-center">
                    <p className="text-sm text-gray-600">Age</p>
                    <p className="text-2xl font-bold text-blue-600">{healthMetrics.age}</p>
                  </div>
                  <div className="bg-green-50 rounded-lg p-4 text-center">
                    <p className="text-sm text-gray-600">Blood Group</p>
                    <p className="text-2xl font-bold text-green-600">{healthMetrics.bloodGroup}</p>
                  </div>
                  <div className="bg-red-50 rounded-lg p-4 text-center">
                    <p className="text-sm text-gray-600">Blood Pressure</p>
                    <p className="text-xl font-bold text-red-600">{healthMetrics.bloodPressure}</p>
                  </div>
                  <div className="bg-orange-50 rounded-lg p-4 text-center">
                    <p className="text-sm text-gray-600">Permanent Address</p>
                    <p className="text-sm font-bold text-orange-600">{healthMetrics.permanentAddress}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <svg className="w-6 h-6 mr-2 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                Nearest Hospital
              </h3>
              {nearbyHospitals.length > 0 && (
                <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-2xl font-bold text-gray-800">{nearbyHospitals[0].name}</h4>
                      <p className="text-gray-600">{nearbyHospitals[0].address}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-red-600">{nearbyHospitals[0].distance} km</p>
                      <p className="text-sm text-gray-600">~{nearbyHospitals[0].eta} mins</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                    <div className="bg-white rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-500">ICU Beds</p>
                      <p className="text-lg font-bold text-green-600">{nearbyHospitals[0].icu}</p>
                    </div>
                    <div className="bg-white rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-500">Ventilators</p>
                      <p className="text-lg font-bold text-green-600">{nearbyHospitals[0].ventilators}</p>
                    </div>
                    <div className="bg-white rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-500">Trauma Units</p>
                      <p className="text-lg font-bold text-green-600">{nearbyHospitals[0].trauma}</p>
                    </div>
                    <div className="bg-white rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-500">Cardiac Units</p>
                      <p className="text-lg font-bold text-green-600">{nearbyHospitals[0].cardiac}</p>
                    </div>
                  </div>
                  {dispatchStatus !== 'idle' && dispatchedHospital && (
                    <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <p className="text-sm font-semibold text-yellow-800">Ambulance Dispatch Status: <span className="uppercase">{dispatchStatus}</span></p>
                      <p className="text-sm text-yellow-700">Hospital: {dispatchedHospital.name}</p>
                      <p className="text-sm text-yellow-700">ETA: {dispatchEta} min{timeRemaining !== null ? ` (approx ${timeRemaining} min left)` : ''}</p>
                    </div>
                  )}
                  <div className="flex space-x-3">
                    <button onClick={() => setActiveTab('hospitals')} className="flex-1 bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition">
                      View on Map
                    </button>
                    <button onClick={() => callNearbyAmbulance(nearbyHospitals[0])} className="flex-1 bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 transition">
                      Call Nearby Ambulance
                    </button>
                    <button onClick={() => nearbyHospitals[0] && showMapDirection(nearbyHospitals[0])} className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                      Get Directions
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <button onClick={() => setActiveTab('emergency')} className="bg-red-100 text-red-700 py-4 rounded-lg font-semibold hover:bg-red-200 transition">
                  🚨 Emergency SOS
                </button>
                <button onClick={() => setActiveTab('hospitals')} className="bg-blue-100 text-blue-700 py-4 rounded-lg font-semibold hover:bg-blue-200 transition">
                  🏥 Find Hospitals
                </button>
                <button onClick={() => setActiveTab('ambulances')} className="bg-orange-100 text-orange-700 py-4 rounded-lg font-semibold hover:bg-orange-200 transition">
                  🚑 Ambulances
                </button>
                <button onClick={() => setActiveTab('firstaid')} className="bg-green-100 text-green-700 py-4 rounded-lg font-semibold hover:bg-green-200 transition">
                  🩹 First Aid
                </button>
                <button onClick={() => setActiveTab('family')} className="bg-purple-100 text-purple-700 py-4 rounded-lg font-semibold hover:bg-purple-200 transition">
                  👨‍👩‍👧‍👦 Family
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'hospitals' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Nearby Hospitals with Equipment Availability</h3>
              
              <div className="bg-blue-50 rounded-lg p-4 mb-6">
                <p className="text-sm text-gray-600 mb-2">Your Current Location:</p>
                <p className="font-mono font-semibold text-gray-800">{location.lat.toFixed(6)}, {location.lng.toFixed(6)}</p>
                <p className="text-sm text-gray-600 mt-1">Accuracy: ±{Math.round(location.accuracy)} meters</p>
              </div>

              <div className="h-96 rounded-lg overflow-hidden mb-6">
                <MapContainer center={[location.lat, location.lng]} zoom={13} style={{ height: '100%', width: '100%' }} ref={mapRef}>
                  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                  <Circle center={[location.lat, location.lng]} radius={location.accuracy} fillColor="#3b82f6" fillOpacity={0.2} color="#3b82f6" />
                  <Marker position={[location.lat, location.lng]}>
                    <Popup>Your Location</Popup>
                  </Marker>
                  {nearbyHospitals.map(hospital => (
                    <Marker key={hospital.id} position={[hospital.lat, hospital.lng]}>
                      <Popup>
                        <div className="text-sm">
                          <p className="font-bold">{hospital.name}</p>
                          <p>{hospital.address}</p>
                          <p className="mt-2">Distance: {hospital.distance} km</p>
                          <p>ETA: ~{hospital.eta} mins</p>
                          <div className="mt-2 text-xs">
                            <p>ICU: {hospital.icu} | Vent: {hospital.ventilators}</p>
                            <p>Trauma: {hospital.trauma} | Cardiac: {hospital.cardiac}</p>
                          </div>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MapContainer>
              </div>

              <div className="space-y-4">
                {nearbyHospitals.map((hospital, index) => (
                  <div key={hospital.id} className="border rounded-lg p-4 hover:shadow-lg transition">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="flex items-center mb-1">
                          <span className="bg-red-600 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center mr-2">
                            {index + 1}
                          </span>
                          <h4 className="text-lg font-bold text-gray-800">{hospital.name}</h4>
                        </div>
                        <p className="text-gray-600 text-sm">{hospital.address}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-red-600">{hospital.distance} km</p>
                        <p className="text-sm text-gray-600">~{hospital.eta} mins</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                      <div className="bg-green-50 rounded p-2 text-center">
                        <p className="text-xs text-gray-500">ICU Beds</p>
                        <p className="font-bold text-green-700">{hospital.icu}</p>
                      </div>
                      <div className="bg-green-50 rounded p-2 text-center">
                        <p className="text-xs text-gray-500">Ventilators</p>
                        <p className="font-bold text-green-700">{hospital.ventilators}</p>
                      </div>
                      <div className="bg-green-50 rounded p-2 text-center">
                        <p className="text-xs text-gray-500">Trauma Units</p>
                        <p className="font-bold text-green-700">{hospital.trauma}</p>
                      </div>
                      <div className="bg-green-50 rounded p-2 text-center">
                        <p className="text-xs text-gray-500">Cardiac Units</p>
                        <p className="font-bold text-green-700">{hospital.cardiac}</p>
                      </div>
                    </div>
                    {dispatchedHospital?.id === hospital.id && dispatchStatus !== 'idle' && (
                      <div className="mb-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <p className="text-xs font-semibold text-yellow-800">Dispatch Status: {dispatchStatus}</p>
                        <p className="text-xs text-yellow-700">ETA: {dispatchEta} min{timeRemaining !== null ? ` (${timeRemaining} min left)` : ''}</p>
                      </div>
                    )}
                    <div className="flex space-x-3">
                      <button onClick={() => callNearbyAmbulance(hospital)} className="flex-1 bg-red-600 text-white py-2 rounded-lg font-semibold hover:bg-red-700 transition">
                        Call Ambulance
                      </button>
                      <button onClick={() => showMapDirection(hospital)} className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
                        Show Directions
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'ambulances' && (
          <AmbulanceList />
        )}

        {activeTab === 'emergency' && (
          <div className="space-y-6">
            <SOSButton />
            <EmergencyContacts />

            {/* Emergency Services */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Emergency Services</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-bold">Ambulance</p>
                    <p className="text-gray-600">Emergency Medical Services</p>
                  </div>
                  <a href="tel:108" className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition">
                    108
                  </a>
                </div>
                <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-bold">Police</p>
                    <p className="text-gray-600">Emergency Police Services</p>
                  </div>
                  <a href="tel:100" className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
                    100
                  </a>
                </div>
                <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-bold">Fire</p>
                    <p className="text-gray-600">Fire Department</p>
                  </div>
                  <a href="tel:101" className="bg-orange-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-orange-700 transition">
                    101
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'firstaid' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">First Aid Instructions</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="border rounded-lg p-6 hover:shadow-lg transition">
                  <h4 className="text-xl font-bold text-red-600 mb-4">Heart Attack</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Call emergency services immediately</li>
                    <li>• Help the person sit down and rest</li>
                    <li>• Give aspirin if not allergic</li>
                    <li>• Perform CPR if unconscious</li>
                    <li>• Loosen tight clothing</li>
                  </ul>
                </div>
                <div className="border rounded-lg p-6 hover:shadow-lg transition">
                  <h4 className="text-xl font-bold text-red-600 mb-4">Bleeding Control</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Apply direct pressure to wound</li>
                    <li>• Use clean cloth or bandage</li>
                    <li>• Elevate the injured area</li>
                    <li>• Apply ice to reduce swelling</li>
                    <li>• Seek medical attention</li>
                  </ul>
                </div>
                <div className="border rounded-lg p-6 hover:shadow-lg transition">
                  <h4 className="text-xl font-bold text-red-600 mb-4">Burns Treatment</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Cool the burn with running water</li>
                    <li>• Remove jewelry from affected area</li>
                    <li>• Cover with sterile gauze</li>
                    <li>• Do not apply ice directly</li>
                    <li>• Seek medical help for severe burns</li>
                  </ul>
                </div>
                <div className="border rounded-lg p-6 hover:shadow-lg transition">
                  <h4 className="text-xl font-bold text-red-600 mb-4">CPR Instructions</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Check for responsiveness</li>
                    <li>• Call emergency services</li>
                    <li>• Perform 30 chest compressions</li>
                    <li>• Give 2 rescue breaths</li>
                    <li>• Continue until help arrives</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'family' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-800">Family Members</h3>
                <button onClick={() => { setShowAddFamily(true); setEditingFamilyId(null); setNewFamilyMember({ name: '', relationship: 'Father', phone: '' }); }} className="bg-red-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-700 transition">
                  + Add Member
                </button>
              </div>

              {showAddFamily && (
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <h4 className="text-lg font-bold text-gray-800 mb-4">{editingFamilyId ? 'Edit Member' : 'Add Family Member'}</h4>
                  <div className="space-y-4">
                    <input type="text" placeholder="Full Name" className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      value={newFamilyMember.name} onChange={e => setNewFamilyMember({ ...newFamilyMember, name: e.target.value })} />
                    <select className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      value={newFamilyMember.relationship} onChange={e => setNewFamilyMember({ ...newFamilyMember, relationship: e.target.value })}>
                      <option value="Father">Father</option>
                      <option value="Mother">Mother</option>
                      <option value="Spouse">Spouse</option>
                      <option value="Child">Child</option>
                      <option value="Friends">Friends</option>
                      <option value="Grandparent">Grandparent</option>
                      <option value="Other">Other</option>
                    </select>
                    <div>
                      <input type="tel" placeholder="Phone Number (10 digits)" className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                        value={newFamilyMember.phone} onChange={e => {
                          const cleaned = e.target.value.replace(/\D/g, '');
                          setNewFamilyMember({ ...newFamilyMember, phone: cleaned.slice(0, 10) });
                        }} />
                      {newFamilyMember.phone && (
                        <p className={`text-xs mt-1 ${isValidIndianPhone(newFamilyMember.phone) ? 'text-green-600' : 'text-red-600'}`}>
                          {isValidIndianPhone(newFamilyMember.phone) ? '✓ Valid phone number' : '✗ Please enter a valid 10-digit number'}
                        </p>
                      )}
                    </div>
                    <div className="flex space-x-3">
                      <button onClick={addFamilyMember} className="flex-1 bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition">
                        {editingFamilyId ? 'Update' : 'Add'}
                      </button>
                      <button onClick={() => setShowAddFamily(false)} className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-400 transition">
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                {familyMembers.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">No family members added yet. Click "Add Member" to get started.</p>
                ) : (
                  familyMembers.map(member => (
                    <div key={member.id} className="border rounded-lg p-4 hover:shadow-lg transition">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="text-lg font-bold text-gray-800">{member.name}</h4>
                          <p className="text-gray-600">{member.relationship}</p>
                          <p className="text-gray-600">📞 {member.phone}</p>
                        </div>
                        <div className="flex space-x-2 flex-wrap">
                          <button onClick={() => callFamilyMember(member.phone)} className="bg-green-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-700 transition flex items-center gap-1">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                            Call
                          </button>
                          <button onClick={() => shareLocationViaSMS(member.phone, member.name)} className="bg-orange-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-orange-700 transition flex items-center gap-1">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                            Share Location
                          </button>
                          <button onClick={() => editFamilyMember(member)} className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
                            Edit
                          </button>
                          <button onClick={() => deleteFamilyMember(member.id)} className="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-700 transition">
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </main>
      <ChatBot />
    </div>
  );
}
