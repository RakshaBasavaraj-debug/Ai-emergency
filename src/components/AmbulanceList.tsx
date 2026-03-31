import React, { useState, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';
import { useAmbulanceFinder, AmbulanceWithDistance } from '../hooks/useAmbulanceFinder';
import AmbulanceCard from './AmbulanceCard';
import RequestModal from './RequestModal';

// Custom ambulance marker icon
const ambulanceIcon = new L.DivIcon({
  html: '<div style="font-size:28px;text-shadow:0 2px 6px rgba(0,0,0,0.3)">🚑</div>',
  className: '',
  iconSize: [36, 36],
  iconAnchor: [18, 18],
});

const userIcon = new L.DivIcon({
  html: '<div style="width:16px;height:16px;background:#3b82f6;border-radius:50%;border:3px solid white;box-shadow:0 2px 8px rgba(59,130,246,0.5)"></div>',
  className: '',
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

const AmbulanceList: React.FC = () => {
  const {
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
  } = useAmbulanceFinder();

  const [selectedAmbulance, setSelectedAmbulance] = useState<AmbulanceWithDistance | null>(null);

  // Pending requests count
  const pendingRequests = useMemo(
    () => activeRequests.filter((r) => r.status === 'pending'),
    [activeRequests]
  );

  // ========================================
  // Loading State
  // ========================================
  if (loading) {
    return (
      <div className="space-y-6">
        <div style={{
          background: 'linear-gradient(135deg, #dc2626, #ea580c)',
          borderRadius: '20px', padding: '24px', color: 'white',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '44px', height: '44px', borderRadius: '14px',
              background: 'rgba(255,255,255,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '24px',
            }}>🚑</div>
            <div>
              <h3 style={{ fontSize: '20px', fontWeight: 700 }}>Finding Ambulances</h3>
              <p style={{ opacity: 0.8, fontSize: '14px' }}>Detecting your location & fetching nearby units...</p>
            </div>
          </div>
        </div>

        {/* Skeleton cards */}
        {[1, 2, 3].map((i) => (
          <div key={i} style={{
            background: 'white', borderRadius: '20px',
            padding: '20px', border: '1px solid #e5e7eb',
            animation: `pulse 1.5s ease-in-out infinite ${i * 0.2}s`,
          }}>
            <style>{`@keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.5; } }`}</style>
            <div style={{ display: 'flex', gap: '14px', marginBottom: '16px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: '#f3f4f6' }} />
              <div style={{ flex: 1 }}>
                <div style={{ width: '60%', height: '16px', background: '#f3f4f6', borderRadius: '8px', marginBottom: '8px' }} />
                <div style={{ width: '40%', height: '12px', background: '#f3f4f6', borderRadius: '6px' }} />
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
              {[1, 2, 3].map((j) => (
                <div key={j} style={{ height: '52px', background: '#f3f4f6', borderRadius: '12px' }} />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  // ========================================
  // Error State
  // ========================================
  if (locationError) {
    return (
      <div className="space-y-6">
        <div style={{
          background: 'white', borderRadius: '20px',
          padding: '40px 24px', textAlign: 'center',
          border: '1px solid #fecaca',
          boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
        }}>
          <div style={{
            width: '80px', height: '80px', borderRadius: '50%',
            background: '#fef2f2', margin: '0 auto 20px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '36px',
          }}>📍</div>
          <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#b91c1c', marginBottom: '8px' }}>
            Location Required
          </h3>
          <p style={{ color: '#6b7280', fontSize: '14px', maxWidth: '300px', margin: '0 auto 20px', lineHeight: 1.6 }}>
            {locationError}
          </p>
          <button
            onClick={refreshLocation}
            style={{
              background: 'linear-gradient(135deg, #dc2626, #ea580c)',
              color: 'white', border: 'none',
              padding: '14px 32px', borderRadius: '14px',
              fontSize: '15px', fontWeight: 600, cursor: 'pointer',
              boxShadow: '0 4px 16px rgba(239,68,68,0.3)',
            }}
          >
            🔄 Retry Location
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header banner */}
      <div style={{
        background: 'linear-gradient(135deg, #dc2626, #ea580c)',
        borderRadius: '20px', padding: '24px', color: 'white',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: '-20px', right: '-20px',
          width: '120px', height: '120px', borderRadius: '50%',
          background: 'rgba(255,255,255,0.08)',
        }} />
        <div style={{
          position: 'absolute', bottom: '-30px', left: '-10px',
          width: '80px', height: '80px', borderRadius: '50%',
          background: 'rgba(255,255,255,0.05)',
        }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '48px', height: '48px', borderRadius: '14px',
                background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '26px',
              }}>🚑</div>
              <div>
                <h3 style={{ fontSize: '22px', fontWeight: 800, letterSpacing: '-0.3px' }}>
                  Nearby Ambulances
                </h3>
                <p style={{ opacity: 0.85, fontSize: '13px' }}>
                  {ambulances.length} available within {radiusKm} km
                  {allAmbulances.length > ambulances.length && (
                    <span> • {allAmbulances.length} total</span>
                  )}
                </p>
              </div>
            </div>

            {/* Radius selector */}
            <div style={{ display: 'flex', gap: '6px' }}>
              {[5, 10, 15].map((r) => (
                <button
                  key={r}
                  onClick={() => setRadiusKm(r)}
                  style={{
                    padding: '6px 14px', borderRadius: '10px',
                    border: 'none', fontSize: '13px', fontWeight: 600,
                    cursor: 'pointer', transition: 'all 0.2s',
                    background: radiusKm === r ? 'white' : 'rgba(255,255,255,0.15)',
                    color: radiusKm === r ? '#dc2626' : 'white',
                  }}
                >
                  {r} km
                </button>
              ))}
            </div>
          </div>

          {/* User location */}
          {userLocation && (
            <div style={{
              marginTop: '14px', background: 'rgba(255,255,255,0.1)',
              borderRadius: '12px', padding: '10px 14px',
              display: 'flex', alignItems: 'center', gap: '8px',
              fontSize: '13px',
            }}>
              <span style={{
                width: '8px', height: '8px', borderRadius: '50%',
                background: '#4ade80', display: 'inline-block',
                animation: 'pulse-dot 2s ease-in-out infinite',
              }} />
              <style>{`@keyframes pulse-dot { 0%,100% { opacity:1; transform:scale(1); } 50% { opacity:0.5; transform:scale(1.3); } }`}</style>
              📍 {userLocation.lat.toFixed(5)}, {userLocation.lng.toFixed(5)}
            </div>
          )}
        </div>
      </div>

      {/* Active requests banner */}
      {pendingRequests.length > 0 && (
        <div style={{
          background: '#fffbeb', border: '1px solid #fde68a',
          borderRadius: '16px', padding: '16px 20px',
          display: 'flex', alignItems: 'center', gap: '12px',
        }}>
          <div style={{
            width: '40px', height: '40px', borderRadius: '50%',
            background: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '20px',
          }}>⏳</div>
          <div>
            <p style={{ fontWeight: 700, color: '#a16207', fontSize: '14px' }}>
              {pendingRequests.length} Pending Request{pendingRequests.length > 1 ? 's' : ''}
            </p>
            <p style={{ color: '#ca8a04', fontSize: '12px' }}>
              Waiting for ambulance response — {pendingRequests[0]?.ambulanceName}
            </p>
          </div>
        </div>
      )}

      {/* Map */}
      {userLocation && ambulances.length > 0 && (
        <div style={{
          background: 'white', borderRadius: '20px', overflow: 'hidden',
          border: '1px solid #e5e7eb', boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
        }}>
          <div style={{
            padding: '16px 20px', borderBottom: '1px solid #f3f4f6',
            display: 'flex', alignItems: 'center', gap: '8px',
          }}>
            <span style={{ fontSize: '18px' }}>🗺️</span>
            <h4 style={{ fontSize: '15px', fontWeight: 700, color: '#1f2937' }}>
              Live Ambulance Map
            </h4>
            <span style={{
              background: '#dcfce7', color: '#15803d',
              padding: '2px 8px', borderRadius: '8px',
              fontSize: '11px', fontWeight: 600, marginLeft: 'auto',
            }}>
              LIVE
            </span>
          </div>
          <div style={{ height: '320px' }}>
            <MapContainer
              center={[userLocation.lat, userLocation.lng]}
              zoom={13}
              style={{ height: '100%', width: '100%' }}
              scrollWheelZoom={true}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; OpenStreetMap'
              />

              {/* User location */}
              <Marker position={[userLocation.lat, userLocation.lng]} icon={userIcon}>
                <Popup>
                  <div style={{ textAlign: 'center', padding: '4px' }}>
                    <strong>📍 Your Location</strong>
                  </div>
                </Popup>
              </Marker>

              {/* Radius circle */}
              <Circle
                center={[userLocation.lat, userLocation.lng]}
                radius={radiusKm * 1000}
                pathOptions={{
                  color: '#ef4444',
                  fillColor: '#ef4444',
                  fillOpacity: 0.06,
                  weight: 1.5,
                  dashArray: '8,6',
                }}
              />

              {/* Ambulance markers */}
              {ambulances.map((amb) => (
                <Marker
                  key={amb.id}
                  position={[amb.latitude, amb.longitude]}
                  icon={ambulanceIcon}
                >
                  <Popup>
                    <div style={{ minWidth: '160px', padding: '4px' }}>
                      <strong style={{ fontSize: '14px' }}>{amb.name}</strong>
                      <p style={{ margin: '4px 0', color: '#6b7280', fontSize: '12px' }}>
                        {amb.vehicleNumber}
                      </p>
                      <p style={{ margin: '2px 0', fontSize: '13px' }}>
                        📏 {amb.distance} km • ⏱️ ~{amb.eta} min
                      </p>
                      <p style={{ margin: '2px 0', fontSize: '13px' }}>
                        📞 {amb.phone}
                      </p>
                      <button
                        onClick={() => setSelectedAmbulance(amb)}
                        style={{
                          marginTop: '8px', width: '100%',
                          background: '#ef4444', color: 'white',
                          border: 'none', padding: '6px 12px',
                          borderRadius: '8px', fontSize: '12px',
                          fontWeight: 600, cursor: 'pointer',
                        }}
                      >
                        🚑 Request
                      </button>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        </div>
      )}

      {/* Ambulance cards */}
      {ambulances.length > 0 ? (
        <div style={{ display: 'grid', gap: '16px' }}>
          {ambulances.map((ambulance, index) => (
            <AmbulanceCard
              key={ambulance.id}
              ambulance={ambulance}
              isNearest={index === 0}
              onRequest={() => setSelectedAmbulance(ambulance)}
              isRequesting={requesting === ambulance.id}
            />
          ))}
        </div>
      ) : (
        /* Empty state */
        <div style={{
          background: 'white', borderRadius: '20px',
          padding: '48px 24px', textAlign: 'center',
          border: '1px solid #e5e7eb',
          boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
        }}>
          <div style={{
            width: '80px', height: '80px', borderRadius: '50%',
            background: '#fef2f2', margin: '0 auto 20px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '36px',
          }}>🚑</div>
          <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#1f2937', marginBottom: '8px' }}>
            No Ambulances Within {radiusKm} km
          </h3>
          <p style={{ color: '#6b7280', fontSize: '14px', maxWidth: '320px', margin: '0 auto 20px', lineHeight: 1.6 }}>
            Try expanding the search radius or call emergency services directly.
          </p>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => setRadiusKm(Math.min(radiusKm + 5, 25))}
              style={{
                background: 'linear-gradient(135deg, #dc2626, #ea580c)',
                color: 'white', border: 'none',
                padding: '12px 24px', borderRadius: '14px',
                fontSize: '14px', fontWeight: 600, cursor: 'pointer',
                boxShadow: '0 4px 16px rgba(239,68,68,0.3)',
              }}
            >
              Expand to {Math.min(radiusKm + 5, 25)} km
            </button>
            <a
              href="tel:108"
              style={{
                background: '#22c55e', color: 'white',
                padding: '12px 24px', borderRadius: '14px',
                fontSize: '14px', fontWeight: 600,
                textDecoration: 'none',
                boxShadow: '0 4px 16px rgba(34,197,94,0.3)',
                display: 'flex', alignItems: 'center', gap: '6px',
              }}
            >
              📞 Call 108
            </a>
          </div>
        </div>
      )}

      {/* Request Modal */}
      {selectedAmbulance && (
        <RequestModal
          ambulance={selectedAmbulance}
          onClose={() => setSelectedAmbulance(null)}
          onRequest={requestAmbulance}
          isRequesting={requesting === selectedAmbulance.id}
        />
      )}
    </div>
  );
};

export default AmbulanceList;
