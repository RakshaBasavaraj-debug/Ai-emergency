import React, { useState } from 'react';
import { AmbulanceWithDistance } from '../hooks/useAmbulanceFinder';

interface RequestModalProps {
  ambulance: AmbulanceWithDistance;
  onClose: () => void;
  onRequest: (ambulance: AmbulanceWithDistance) => Promise<{ success: boolean; error?: string }>;
  isRequesting: boolean;
}

const RequestModal: React.FC<RequestModalProps> = ({ ambulance, onClose, onRequest, isRequesting }) => {
  const [status, setStatus] = useState<'options' | 'sending' | 'success' | 'error'>('options');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSendRequest = async () => {
    setStatus('sending');
    const result = await onRequest(ambulance);
    if (result.success) {
      setStatus('success');
      setTimeout(() => onClose(), 2500);
    } else {
      setStatus('error');
      setErrorMsg(result.error || 'Failed to send request');
    }
  };

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)',
        animation: 'fadeIn 0.2s ease',
        padding: '16px',
      }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes checkmark {
          0% { transform: scale(0) rotate(45deg); opacity: 0; }
          50% { transform: scale(1.2) rotate(45deg); opacity: 1; }
          100% { transform: scale(1) rotate(45deg); opacity: 1; }
        }
        @keyframes pulse-success {
          0%, 100% { box-shadow: 0 0 0 0 rgba(34,197,94,0.4); }
          50% { box-shadow: 0 0 0 20px rgba(34,197,94,0); }
        }
      `}</style>

      <div
        style={{
          background: 'white', borderRadius: '24px',
          width: '100%', maxWidth: '420px',
          boxShadow: '0 25px 60px rgba(0,0,0,0.25)',
          overflow: 'hidden',
          animation: 'slideUp 0.3s ease',
        }}
      >
        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #dc2626, #ea580c)',
          padding: '24px', color: 'white', position: 'relative',
        }}>
          <button
            onClick={onClose}
            style={{
              position: 'absolute', top: '16px', right: '16px',
              background: 'rgba(255,255,255,0.2)', border: 'none',
              borderRadius: '50%', width: '32px', height: '32px',
              color: 'white', fontSize: '18px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            ✕
          </button>
          <div style={{ fontSize: '36px', marginBottom: '8px' }}>🚑</div>
          <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '4px' }}>
            {ambulance.name}
          </h3>
          <p style={{ opacity: 0.85, fontSize: '14px' }}>
            {ambulance.vehicleNumber} • {ambulance.distance} km away • ~{ambulance.eta} min ETA
          </p>
        </div>

        {/* Content */}
        <div style={{ padding: '24px' }}>
          {status === 'options' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <p style={{ color: '#6b7280', fontSize: '14px', textAlign: 'center', marginBottom: '8px' }}>
                Choose how to connect with this ambulance
              </p>

              {/* Call button */}
              <a
                href={`tel:${ambulance.phone}`}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                  background: '#22c55e', color: 'white',
                  padding: '16px', borderRadius: '16px',
                  fontSize: '16px', fontWeight: 600,
                  textDecoration: 'none',
                  transition: 'all 0.2s ease',
                  boxShadow: '0 4px 16px rgba(34,197,94,0.3)',
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                </svg>
                Call Now — {ambulance.phone}
              </a>

              {/* Request button */}
              <button
                onClick={handleSendRequest}
                disabled={isRequesting}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                  background: 'linear-gradient(135deg, #dc2626, #ea580c)',
                  color: 'white',
                  padding: '16px', borderRadius: '16px', border: 'none',
                  fontSize: '16px', fontWeight: 600, cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  boxShadow: '0 4px 16px rgba(239,68,68,0.3)',
                  opacity: isRequesting ? 0.6 : 1,
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
                Send Request via App
              </button>

              <button
                onClick={onClose}
                style={{
                  background: 'none', border: '2px solid #e5e7eb',
                  padding: '12px', borderRadius: '14px',
                  color: '#6b7280', fontSize: '14px', fontWeight: 500,
                  cursor: 'pointer', transition: 'all 0.2s',
                }}
              >
                Cancel
              </button>
            </div>
          )}

          {status === 'sending' && (
            <div style={{ textAlign: 'center', padding: '24px 0' }}>
              <div style={{
                width: '48px', height: '48px',
                border: '3px solid #e5e7eb', borderTopColor: '#ef4444',
                borderRadius: '50%', margin: '0 auto 16px',
                animation: 'spin 0.8s linear infinite',
              }} />
              <p style={{ color: '#6b7280', fontWeight: 500 }}>Sending request...</p>
              <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </div>
          )}

          {status === 'success' && (
            <div style={{ textAlign: 'center', padding: '24px 0' }}>
              <div style={{
                width: '64px', height: '64px', borderRadius: '50%',
                background: '#22c55e', margin: '0 auto 16px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                animation: 'pulse-success 1.5s ease-in-out infinite',
              }}>
                <div style={{
                  width: '16px', height: '28px',
                  borderRight: '3px solid white', borderBottom: '3px solid white',
                  animation: 'checkmark 0.4s ease 0.2s both',
                }} />
              </div>
              <h4 style={{ color: '#15803d', fontSize: '18px', fontWeight: 700, marginBottom: '4px' }}>
                Request Sent!
              </h4>
              <p style={{ color: '#6b7280', fontSize: '14px' }}>
                {ambulance.name} has been notified. Stay on this screen.
              </p>
            </div>
          )}

          {status === 'error' && (
            <div style={{ textAlign: 'center', padding: '24px 0' }}>
              <div style={{
                width: '64px', height: '64px', borderRadius: '50%',
                background: '#fef2f2', margin: '0 auto 16px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '28px',
              }}>
                ❌
              </div>
              <h4 style={{ color: '#b91c1c', fontSize: '16px', fontWeight: 600, marginBottom: '4px' }}>
                Request Failed
              </h4>
              <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '16px' }}>{errorMsg}</p>
              <button
                onClick={() => setStatus('options')}
                style={{
                  background: '#ef4444', color: 'white',
                  padding: '12px 24px', borderRadius: '12px', border: 'none',
                  fontWeight: 600, cursor: 'pointer',
                }}
              >
                Try Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RequestModal;
