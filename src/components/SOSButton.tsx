import React, { useState, useCallback, useEffect, useRef } from 'react';
import { useSOS } from '../hooks/useSOS';
import { useEmergencyContacts } from '../hooks/useEmergencyContacts';
import { useAuth } from '../context/AuthContext';
import { useFCM } from '../hooks/useFCM';

const SOSButton: React.FC = () => {
  const { triggerSOS, loading, error, success, stepStatus } = useSOS();
  const { contacts } = useEmergencyContacts();
  const { firebaseUser } = useAuth();
  const { permission, requestPermission, error: fcmError } = useFCM();

  const [showConfirm, setShowConfirm] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [sosSteps, setSosSteps] = useState({
    location: 'pending', // pending, loading, success, error
    notification: 'pending',
    mapsLink: 'pending',
    alert: 'pending'
  });
  const recognitionRef = useRef<any>(null);
  const countdownRef = useRef<NodeJS.Timeout | null>(null);

  // Voice trigger using Web Speech API
  const startVoiceListening = useCallback(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event: any) => {
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript.toLowerCase().trim();
        if (transcript.includes('help me') || transcript.includes('emergency') || transcript.includes('help')) {
          setShowConfirm(true);
          setCountdown(5);
          recognition.stop();
          setIsListening(false);
          break;
        }
      }
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
    setIsListening(true);
  }, []);

  const stopVoiceListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  }, []);

  // Countdown auto-trigger
  useEffect(() => {
    if (countdown > 0) {
      countdownRef.current = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
    } else if (countdown === 0 && showConfirm) {
      // Auto trigger when countdown reaches 0
      handleSOSTrigger();
      setShowConfirm(false);
    }
    return () => {
      if (countdownRef.current) clearTimeout(countdownRef.current);
    };
  }, [countdown, showConfirm]);

  const handleSOSClick = () => {
    if (!firebaseUser) {
      alert('Please sign in to use emergency features');
      return;
    }
    setShowConfirm(true);
    setCountdown(5);
    setSosSteps({
      location: 'pending',
      notification: 'pending',
      mapsLink: 'pending',
      alert: 'pending'
    });
  };

  const handleSOSTrigger = async () => {
    setShowConfirm(false);
    setCountdown(0);
    const validContacts = contacts.filter(c => c.deviceToken);
    await triggerSOS(validContacts.length > 0 ? validContacts : contacts);
  };

  const handleCancel = () => {
    setShowConfirm(false);
    setCountdown(0);
    if (countdownRef.current) clearTimeout(countdownRef.current);
  };

  const hasSpeechAPI = typeof window !== 'undefined' &&
    ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);

  return (
    <>
      <style>{`
        @keyframes sos-pulse {
          0% { box-shadow: 0 0 0 0 rgba(239,68,68,0.6); }
          70% { box-shadow: 0 0 0 30px rgba(239,68,68,0); }
          100% { box-shadow: 0 0 0 0 rgba(239,68,68,0); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }
        @keyframes countdown-ring {
          from { stroke-dashoffset: 0; }
          to { stroke-dashoffset: 283; }
        }
      `}</style>

      <div style={{
        background: 'linear-gradient(135deg, #991b1b, #dc2626, #b91c1c)',
        borderRadius: '24px', padding: '32px',
        position: 'relative', overflow: 'hidden',
        boxShadow: '0 12px 40px rgba(185,28,28,0.35)',
      }}>
        {/* Decorative circles */}
        <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '160px', height: '160px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
        <div style={{ position: 'absolute', bottom: '-20px', left: '-20px', width: '100px', height: '100px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <h3 style={{ color: 'white', fontSize: '24px', fontWeight: 800, textAlign: 'center', marginBottom: '8px' }}>
            Emergency SOS
          </h3>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', textAlign: 'center', marginBottom: '28px' }}>
            Press the button or say "Help me" to alert all contacts
          </p>

          {/* SOS Button */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
            <button
              onClick={handleSOSClick}
              disabled={loading || !firebaseUser}
              style={{
                width: '140px', height: '140px',
                borderRadius: '50%',
                background: loading
                  ? 'rgba(255,255,255,0.3)'
                  : 'linear-gradient(135deg, #ffffff, #fecaca)',
                border: '4px solid rgba(255,255,255,0.4)',
                color: '#dc2626',
                fontSize: '28px', fontWeight: 900,
                cursor: loading ? 'not-allowed' : 'pointer',
                animation: loading ? 'none' : 'sos-pulse 2s ease-in-out infinite',
                transition: 'transform 0.2s',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexDirection: 'column' as const,
              }}
            >
              {loading ? (
                <div style={{
                  width: '36px', height: '36px',
                  border: '3px solid rgba(220,38,38,0.2)',
                  borderTopColor: '#dc2626',
                  borderRadius: '50%',
                  animation: 'spin 0.8s linear infinite',
                }} />
              ) : (
                <>
                  <span style={{ fontSize: '32px', lineHeight: 1 }}>🚨</span>
                  <span style={{ fontSize: '20px', letterSpacing: '3px', marginTop: '4px' }}>SOS</span>
                </>
              )}
            </button>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          </div>

          {/* Voice Trigger */}
          {hasSpeechAPI && (
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <button
                onClick={isListening ? stopVoiceListening : startVoiceListening}
                style={{
                  background: isListening ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.15)',
                  border: isListening ? '2px solid #4ade80' : '2px solid rgba(255,255,255,0.2)',
                  color: 'white',
                  padding: '10px 20px', borderRadius: '12px',
                  fontSize: '13px', fontWeight: 600, cursor: 'pointer',
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  transition: 'all 0.2s',
                }}
              >
                {isListening ? (
                  <>
                    <span style={{
                      width: '10px', height: '10px', borderRadius: '50%',
                      background: '#4ade80', display: 'inline-block',
                      animation: 'sos-pulse 1s ease-in-out infinite',
                    }} />
                    Listening... Say "Help me"
                  </>
                ) : (
                  <>🎤 Enable Voice Trigger</>
                )}
              </button>
            </div>
          )}

          {/* Notification Permission */}
          {firebaseUser && permission !== 'granted' && (
            <div style={{
              background: 'rgba(255,255,255,0.1)', borderRadius: '14px',
              padding: '14px', marginBottom: '16px',
              display: 'flex', alignItems: 'center', gap: '10px',
            }}>
              <span style={{ fontSize: '18px' }}>🔔</span>
              <div style={{ flex: 1 }}>
                <p style={{ color: 'white', fontSize: '13px', fontWeight: 600 }}>
                  Enable Notifications
                </p>
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '11px' }}>
                  Required to send push alerts to contacts
                </p>
              </div>
              <button
                onClick={requestPermission}
                style={{
                  background: 'white', color: '#dc2626', border: 'none',
                  padding: '8px 16px', borderRadius: '10px',
                  fontSize: '12px', fontWeight: 700, cursor: 'pointer',
                }}
              >
                Enable
              </button>
            </div>
          )}

          {/* FCM Error */}
          {fcmError && (
            <div style={{
              background: 'rgba(251,191,36,0.15)', borderRadius: '12px',
              padding: '10px 14px', marginBottom: '12px',
              color: '#fde68a', fontSize: '12px',
            }}>
              ⚠️ {fcmError}
            </div>
          )}

          {/* Status info */}
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px',
          }}>
            <div style={{
              background: 'rgba(255,255,255,0.1)', borderRadius: '12px',
              padding: '12px', textAlign: 'center',
            }}>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '11px', marginBottom: '4px' }}>
                Notifications
              </p>
              <p style={{ color: 'white', fontSize: '13px', fontWeight: 700 }}>
                {permission === 'granted' ? '✅ Enabled' : '⚠️ Disabled'}
              </p>
            </div>
            <div style={{
              background: 'rgba(255,255,255,0.1)', borderRadius: '12px',
              padding: '12px', textAlign: 'center',
            }}>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '11px', marginBottom: '4px' }}>
                Contacts
              </p>
              <p style={{ color: 'white', fontSize: '13px', fontWeight: 700 }}>
                {contacts.length} saved
              </p>
            </div>
          </div>

          {/* What this will do */}
          <div style={{
            marginTop: '16px', background: 'rgba(255,255,255,0.08)',
            borderRadius: '12px', padding: '14px',
          }}>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>
              When triggered, this will:
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {['📍 Get Location', '📱 Push Notify', '🗺️ Share Maps Link', '📋 Log Alert'].map((item, i) => (
                <span key={i} style={{
                  background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.8)',
                  padding: '4px 10px', borderRadius: '8px',
                  fontSize: '11px', fontWeight: 500,
                }}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Success message with step details */}
      {success && (
        <div style={{
          background: '#f0fdf4', border: '2px solid #86efac',
          borderRadius: '16px', padding: '20px',
          marginTop: '16px',
          animation: 'slideUp 0.3s ease',
        }}>
          <style>{`@keyframes slideUp { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }`}</style>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div style={{
              width: '48px', height: '48px', borderRadius: '50%',
              background: '#22c55e', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              fontSize: '24px',
            }}>✅</div>
            <div>
              <h4 style={{ color: '#15803d', fontWeight: 700, fontSize: '16px' }}>
                Alert Sent Successfully!
              </h4>
              <p style={{ color: '#16a34a', fontSize: '13px' }}>
                All procedures executed successfully.
              </p>
            </div>
          </div>
          
          {/* Step details */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '12px' }}>
            {[
              { label: 'Get Location', icon: '📍', key: 'location' },
              { label: 'Push Notify', icon: '📱', key: 'notification' },
              { label: 'Share Maps Link', icon: '🗺️', key: 'mapsLink' },
              { label: 'Log Alert', icon: '📋', key: 'alert' }
            ].map(step => (
              <div key={step.key} style={{
                background: 'rgba(34,197,94,0.1)', borderRadius: '10px',
                padding: '10px', display: 'flex', alignItems: 'center', gap: '8px',
                border: stepStatus[step.key as keyof typeof stepStatus] === 'success' ? '1px solid #86efac' : '1px solid transparent'
              }}>
                <span style={{ fontSize: '16px' }}>{step.icon}</span>
                <span style={{ fontSize: '12px', color: '#15803d', fontWeight: 600 }}>{step.label}</span>
                <span style={{ marginLeft: 'auto', fontSize: '14px' }}>
                  {stepStatus[step.key as keyof typeof stepStatus] === 'success' ? '✓' : '•'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Processing status */}
      {loading && (
        <div style={{
          background: '#fef3c7', border: '2px solid #fcd34d',
          borderRadius: '16px', padding: '20px',
          marginTop: '16px',
          animation: 'slideUp 0.3s ease',
        }}>
          <style>{`@keyframes slideUp { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }`}</style>
          <h4 style={{ color: '#92400e', fontWeight: 700, fontSize: '16px', marginBottom: '12px' }}>
            🚨 Emergency Alert Processing...
          </h4>
          
          {/* Step status grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {[
              { label: 'Get Location', icon: '📍', key: 'location' },
              { label: 'Push Notify', icon: '📱', key: 'notification' },
              { label: 'Share Maps Link', icon: '🗺️', key: 'mapsLink' },
              { label: 'Log Alert', icon: '📋', key: 'alert' }
            ].map(step => {
              const status = stepStatus[step.key as keyof typeof stepStatus];
              const isLoading = status === 'loading';
              const isDone = status === 'success';
              const isFailed = status === 'error';
              
              return (
                <div key={step.key} style={{
                  background: isLoading ? '#fef08a' : isDone ? '#dcfce7' : '#fef3c7',
                  borderRadius: '10px', padding: '10px',
                  display: 'flex', alignItems: 'center', gap: '8px',
                  border: `1px solid ${isLoading ? '#fcd34d' : isDone ? '#86efac' : isFailed ? '#fca5a5' : '#fde68a'}`,
                  opacity: status === 'pending' ? 0.5 : 1,
                }}>
                  <span style={{ fontSize: '16px' }}>{step.icon}</span>
                  <span style={{ 
                    fontSize: '12px', 
                    fontWeight: 600,
                    color: isDone ? '#15803d' : isFailed ? '#b91c1c' : '#92400e'
                  }}>
                    {step.label}
                  </span>
                  <span style={{ marginLeft: 'auto', fontSize: '14px' }}>
                    {isLoading ? (
                      <span style={{ 
                        display: 'inline-block', 
                        animation: 'spin 1s linear infinite',
                        fontSize: '12px'
                      }}>⏳</span>
                    ) : isDone ? (
                      '✓'
                    ) : isFailed ? (
                      '✗'
                    ) : (
                      '○'
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Error message */}
      {error && !loading && (
        <div style={{
          background: '#fef2f2', border: '2px solid #fecaca',
          borderRadius: '16px', padding: '16px',
          marginTop: '16px', color: '#b91c1c',
          fontSize: '14px', display: 'flex',
          alignItems: 'center', gap: '10px',
          animation: 'shake 0.3s ease',
        }}>
          <span style={{ fontSize: '20px' }}>❌</span>
          <span>{error}</span>
        </div>
      )}

      {/* Confirmation modal */}
      {showConfirm && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 9999,
          background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '16px', animation: 'fadeIn 0.2s ease',
        }}>
          <style>{`@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }`}</style>
          <div style={{
            background: 'white', borderRadius: '28px',
            padding: '36px', textAlign: 'center',
            maxWidth: '380px', width: '100%',
            boxShadow: '0 25px 60px rgba(0,0,0,0.3)',
            animation: 'slideUp 0.3s ease',
          }}>
            {/* Countdown circle */}
            <div style={{ position: 'relative', width: '100px', height: '100px', margin: '0 auto 20px' }}>
              <svg width="100" height="100" viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)' }}>
                <circle cx="50" cy="50" r="45" fill="none" stroke="#fee2e2" strokeWidth="6" />
                <circle
                  cx="50" cy="50" r="45" fill="none"
                  stroke="#dc2626" strokeWidth="6"
                  strokeDasharray="283"
                  strokeDashoffset={283 - (283 * countdown) / 5}
                  strokeLinecap="round"
                  style={{ transition: 'stroke-dashoffset 1s linear' }}
                />
              </svg>
              <div style={{
                position: 'absolute', inset: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '36px', fontWeight: 900, color: '#dc2626',
              }}>
                {countdown}
              </div>
            </div>

            <h3 style={{ fontSize: '22px', fontWeight: 800, color: '#1f2937', marginBottom: '8px' }}>
              Sending Emergency Alert
            </h3>
            <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '24px', lineHeight: 1.5 }}>
              Alert will be sent automatically in {countdown} second{countdown !== 1 ? 's' : ''}.
              <br />Tap <strong>Send Now</strong> or <strong>Cancel</strong> to stop.
            </p>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={handleCancel}
                style={{
                  flex: 1, padding: '14px', borderRadius: '14px',
                  border: '2px solid #e5e7eb', background: 'white',
                  color: '#6b7280', fontWeight: 700, fontSize: '15px',
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleSOSTrigger}
                style={{
                  flex: 1, padding: '14px', borderRadius: '14px',
                  border: 'none',
                  background: 'linear-gradient(135deg, #dc2626, #ea580c)',
                  color: 'white', fontWeight: 700, fontSize: '15px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 16px rgba(239,68,68,0.4)',
                }}
              >
                🚨 Send Now
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SOSButton;