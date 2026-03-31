import React from 'react';
import { AmbulanceWithDistance } from '../hooks/useAmbulanceFinder';

interface AmbulanceCardProps {
  ambulance: AmbulanceWithDistance;
  isNearest: boolean;
  onRequest: () => void;
  isRequesting: boolean;
}

const AmbulanceCard: React.FC<AmbulanceCardProps> = ({ ambulance, isNearest, onRequest, isRequesting }) => {
  const getDistanceColor = (d: number) => {
    if (d <= 1) return { bg: '#dcfce7', text: '#15803d', label: 'Very Close' };
    if (d <= 3) return { bg: '#fef9c3', text: '#a16207', label: 'Nearby' };
    return { bg: '#fee2e2', text: '#b91c1c', label: 'Moderate' };
  };

  const distInfo = getDistanceColor(ambulance.distance);

  return (
    <div
      id={`ambulance-card-${ambulance.id}`}
      style={{
        background: 'white',
        borderRadius: '20px',
        overflow: 'hidden',
        border: isNearest ? '2px solid #22c55e' : '1px solid #e5e7eb',
        boxShadow: isNearest
          ? '0 8px 32px rgba(34,197,94,0.15), 0 0 0 1px rgba(34,197,94,0.1)'
          : '0 4px 16px rgba(0,0,0,0.06)',
        transition: 'all 0.3s ease',
        position: 'relative' as const,
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)';
        (e.currentTarget as HTMLDivElement).style.boxShadow = '0 12px 40px rgba(0,0,0,0.12)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
        (e.currentTarget as HTMLDivElement).style.boxShadow = isNearest
          ? '0 8px 32px rgba(34,197,94,0.15)'
          : '0 4px 16px rgba(0,0,0,0.06)';
      }}
    >
      {/* Nearest badge */}
      {isNearest && (
        <div style={{
          position: 'absolute', top: '12px', right: '12px', zIndex: 2,
          background: 'linear-gradient(135deg, #22c55e, #16a34a)',
          color: 'white', padding: '4px 12px', borderRadius: '20px',
          fontSize: '11px', fontWeight: 700, letterSpacing: '0.5px',
          display: 'flex', alignItems: 'center', gap: '4px',
          boxShadow: '0 4px 12px rgba(34,197,94,0.35)',
        }}>
          <span style={{
            width: '6px', height: '6px', borderRadius: '50%',
            background: 'white', display: 'inline-block',
            animation: 'pulse-dot 1.5s ease-in-out infinite',
          }} />
          NEAREST
        </div>
      )}

      <style>{`
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.3); }
        }
      `}</style>

      {/* Card body */}
      <div style={{ padding: '20px' }}>
        {/* Top row: Name & vehicle */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', marginBottom: '16px' }}>
          <div style={{
            width: '48px', height: '48px', borderRadius: '14px',
            background: isNearest
              ? 'linear-gradient(135deg, #22c55e, #16a34a)'
              : 'linear-gradient(135deg, #ef4444, #f97316)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '24px', flexShrink: 0,
            boxShadow: isNearest
              ? '0 4px 16px rgba(34,197,94,0.3)'
              : '0 4px 16px rgba(239,68,68,0.2)',
          }}>
            🚑
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h4 style={{
              fontSize: '16px', fontWeight: 700, color: '#1f2937',
              marginBottom: '2px', lineHeight: '1.3',
            }}>
              {ambulance.name}
            </h4>
            <p style={{ fontSize: '13px', color: '#9ca3af', fontWeight: 500 }}>
              {ambulance.vehicleNumber}
            </p>
          </div>
        </div>

        {/* Metrics row */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px',
          marginBottom: '16px',
        }}>
          {/* Distance */}
          <div style={{
            background: distInfo.bg, borderRadius: '12px',
            padding: '10px', textAlign: 'center',
          }}>
            <p style={{ fontSize: '18px', fontWeight: 800, color: distInfo.text }}>
              {ambulance.distance} <span style={{ fontSize: '11px', fontWeight: 600 }}>km</span>
            </p>
            <p style={{ fontSize: '10px', color: distInfo.text, fontWeight: 600, marginTop: '2px' }}>
              {distInfo.label}
            </p>
          </div>

          {/* ETA */}
          <div style={{
            background: '#eff6ff', borderRadius: '12px',
            padding: '10px', textAlign: 'center',
          }}>
            <p style={{ fontSize: '18px', fontWeight: 800, color: '#2563eb' }}>
              {ambulance.eta} <span style={{ fontSize: '11px', fontWeight: 600 }}>min</span>
            </p>
            <p style={{ fontSize: '10px', color: '#2563eb', fontWeight: 600, marginTop: '2px' }}>
              Est. ETA
            </p>
          </div>

          {/* Status */}
          <div style={{
            background: '#f0fdf4', borderRadius: '12px',
            padding: '10px', textAlign: 'center',
          }}>
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              gap: '4px', marginBottom: '2px',
            }}>
              <span style={{
                width: '8px', height: '8px', borderRadius: '50%',
                background: '#22c55e', display: 'inline-block',
                animation: 'pulse-dot 2s ease-in-out infinite',
              }} />
              <span style={{ fontSize: '13px', fontWeight: 700, color: '#15803d' }}>
                Online
              </span>
            </div>
            <p style={{ fontSize: '10px', color: '#15803d', fontWeight: 600 }}>
              Available
            </p>
          </div>
        </div>

        {/* Action buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <a
            href={`tel:${ambulance.phone}`}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
              background: '#22c55e', color: 'white',
              padding: '12px', borderRadius: '14px',
              fontSize: '14px', fontWeight: 600,
              textDecoration: 'none',
              transition: 'all 0.2s ease',
              boxShadow: '0 2px 8px rgba(34,197,94,0.25)',
            }}
          >
            📞 Call
          </a>
          <button
            onClick={onRequest}
            disabled={isRequesting}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
              background: 'linear-gradient(135deg, #dc2626, #ea580c)',
              color: 'white',
              padding: '12px', borderRadius: '14px', border: 'none',
              fontSize: '14px', fontWeight: 600, cursor: 'pointer',
              transition: 'all 0.2s ease',
              boxShadow: '0 2px 8px rgba(239,68,68,0.25)',
              opacity: isRequesting ? 0.6 : 1,
            }}
          >
            {isRequesting ? (
              <>
                <div style={{
                  width: '14px', height: '14px',
                  border: '2px solid rgba(255,255,255,0.3)',
                  borderTopColor: 'white', borderRadius: '50%',
                  animation: 'spin 0.6s linear infinite',
                }} />
                Sending...
              </>
            ) : (
              <>🚑 Request</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AmbulanceCard;
