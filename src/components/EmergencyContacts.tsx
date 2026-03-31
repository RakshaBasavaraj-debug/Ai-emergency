import React, { useState } from 'react';
import { useEmergencyContacts } from '../hooks/useEmergencyContacts';

const EmergencyContacts: React.FC = () => {
  const { contacts, loading, addContact, deleteContact, error, success } = useEmergencyContacts();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newContact, setNewContact] = useState({ name: '', phone: '' });
  const [adding, setAdding] = useState(false);

  const handleAddContact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContact.name.trim() || !newContact.phone.trim()) return;

    setAdding(true);
    try {
      await addContact(newContact.name.trim(), newContact.phone.trim());
      setNewContact({ name: '', phone: '' });
      setShowAddForm(false);
    } catch (err) {
      console.error('Error adding contact:', err);
    } finally {
      setAdding(false);
    }
  };

  const shareRegistrationInstructions = (contact: { name: string; phone: string }) => {
    const smsBody = encodeURIComponent(
      `Hi ${contact.name},\n\nPlease install and open the ResQAI app and allow notifications to receive emergency alerts.\n\nLink: https://your-app-url.example.com\n\nOnce done, your status will show 'Registered for push'.`
    );

    if (!contact.phone) {
      alert('Phone number is missing for this contact.');
      return;
    }

    window.location.href = `sms:${contact.phone}?body=${smsBody}`;
  };

  const handleDeleteContact = async (contactId: string) => {
    if (window.confirm('Remove this emergency contact?')) {
      try {
        await deleteContact(contactId);
      } catch (err) {
        console.error('Error deleting contact:', err);
      }
    }
  };

  return (
    <div style={{
      background: 'white', borderRadius: '20px',
      boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{
        padding: '20px 24px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        borderBottom: '1px solid #f3f4f6',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '40px', height: '40px', borderRadius: '12px',
            background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '20px',
          }}>👥</div>
          <div>
            <h3 style={{ fontSize: '17px', fontWeight: 700, color: '#1f2937' }}>
              Emergency Contacts
            </h3>
            <p style={{ fontSize: '12px', color: '#9ca3af' }}>
              {contacts.length} contact{contacts.length !== 1 ? 's' : ''} saved
            </p>
          </div>
        </div>
        <button
          onClick={() => {
            setShowAddForm(!showAddForm);
            if (showAddForm) setNewContact({ name: '', phone: '' });
          }}
          style={{
            background: showAddForm ? '#f3f4f6' : 'linear-gradient(135deg, #3b82f6, #6366f1)',
            color: showAddForm ? '#6b7280' : 'white',
            border: 'none', padding: '8px 16px',
            borderRadius: '10px', fontSize: '13px',
            fontWeight: 600, cursor: 'pointer',
            transition: 'all 0.2s',
          }}
        >
          {showAddForm ? '✕ Cancel' : '+ Add Contact'}
        </button>
      </div>

      {/* Messages */}
      {error && (
        <div style={{
          margin: '12px 24px', padding: '12px 16px',
          background: '#fef2f2', border: '1px solid #fecaca',
          borderRadius: '12px', color: '#b91c1c', fontSize: '13px',
          display: 'flex', alignItems: 'center', gap: '8px',
        }}>
          ❌ {error}
        </div>
      )}

      {success && (
        <div style={{
          margin: '12px 24px', padding: '12px 16px',
          background: '#f0fdf4', border: '1px solid #86efac',
          borderRadius: '12px', color: '#15803d', fontSize: '13px',
          display: 'flex', alignItems: 'center', gap: '8px',
        }}>
          ✅ Operation successful!
        </div>
      )}

      {/* Add form */}
      {showAddForm && (
        <form onSubmit={handleAddContact} style={{
          padding: '20px 24px', background: '#f9fafb',
          borderBottom: '1px solid #f3f4f6',
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 600, color: '#6b7280', display: 'block', marginBottom: '6px' }}>
                Name
              </label>
              <input
                type="text"
                value={newContact.name}
                onChange={(e) => setNewContact(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Contact name"
                required
                style={{
                  width: '100%', padding: '12px 14px',
                  border: '2px solid #e5e7eb', borderRadius: '12px',
                  fontSize: '14px', outline: 'none',
                  transition: 'border-color 0.2s',
                  boxSizing: 'border-box' as const,
                }}
                onFocus={e => e.target.style.borderColor = '#3b82f6'}
                onBlur={e => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 600, color: '#6b7280', display: 'block', marginBottom: '6px' }}>
                Phone Number
              </label>
              <input
                type="tel"
                value={newContact.phone}
                onChange={(e) => setNewContact(prev => ({ ...prev, phone: e.target.value }))}
                placeholder="+91 XXXXXXXXXX"
                required
                style={{
                  width: '100%', padding: '12px 14px',
                  border: '2px solid #e5e7eb', borderRadius: '12px',
                  fontSize: '14px', outline: 'none',
                  transition: 'border-color 0.2s',
                  boxSizing: 'border-box' as const,
                }}
                onFocus={e => e.target.style.borderColor = '#3b82f6'}
                onBlur={e => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>
          </div>
          <div style={{ marginTop: '14px', display: 'flex', justifyContent: 'flex-end' }}>
            <button
              type="submit"
              disabled={adding}
              style={{
                background: 'linear-gradient(135deg, #22c55e, #16a34a)',
                color: 'white', border: 'none',
                padding: '10px 24px', borderRadius: '12px',
                fontSize: '14px', fontWeight: 600, cursor: 'pointer',
                opacity: adding ? 0.6 : 1,
                display: 'flex', alignItems: 'center', gap: '6px',
                boxShadow: '0 4px 12px rgba(34,197,94,0.3)',
              }}
            >
              {adding ? 'Adding...' : '✓ Add Contact'}
            </button>
          </div>
        </form>
      )}

      {/* Contact list */}
      <div style={{ padding: '16px 24px' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '24px 0', color: '#9ca3af' }}>
            Loading contacts...
          </div>
        ) : contacts.length === 0 ? (
          <div style={{
            textAlign: 'center', padding: '32px 0',
          }}>
            <div style={{ fontSize: '40px', marginBottom: '12px' }}>👨‍👩‍👧‍👦</div>
            <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '4px', fontWeight: 600 }}>
              No emergency contacts yet
            </p>
            <p style={{ color: '#9ca3af', fontSize: '12px' }}>
              Add contacts who should be notified in emergencies
            </p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {contacts.map((contact) => (
              <div
                key={contact.id}
                style={{
                  display: 'flex', alignItems: 'center',
                  padding: '14px 16px', background: '#f9fafb',
                  borderRadius: '14px', gap: '12px',
                  transition: 'all 0.2s',
                }}
              >
                <div style={{
                  width: '42px', height: '42px', borderRadius: '50%',
                  background: 'linear-gradient(135deg, #f97316, #ef4444)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'white', fontWeight: 800, fontSize: '16px',
                  flexShrink: 0,
                }}>
                  {contact.name.charAt(0).toUpperCase()}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontWeight: 700, color: '#1f2937', fontSize: '14px' }}>
                    {contact.name}
                  </p>
                  <p style={{ color: '#6b7280', fontSize: '13px' }}>
                    📞 {contact.phone}
                  </p>
                  <p style={{
                    fontSize: '11px', marginTop: '2px',
                    color: contact.deviceToken ? '#16a34a' : '#d97706',
                    fontWeight: 600,
                  }}>
                    {contact.deviceToken ? '✅ Registered for push' : '⚠️ Not registered yet'}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                  <a
                    href={`tel:${contact.phone}`}
                    style={{
                      width: '36px', height: '36px', borderRadius: '10px',
                      background: '#dcfce7', display: 'flex',
                      alignItems: 'center', justifyContent: 'center',
                      fontSize: '16px', textDecoration: 'none',
                    }}
                  >
                    📞
                  </a>
                  {!contact.deviceToken && (
                    <button
                      onClick={() => shareRegistrationInstructions(contact as any)}
                      style={{
                        width: '36px', height: '36px', borderRadius: '10px',
                        background: '#fef3c7', border: 'none',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '16px', cursor: 'pointer',
                      }}
                      title="Send registration instructions"
                    >
                      ✉️
                    </button>
                  )}
                  <button
                    onClick={() => handleDeleteContact(contact.id)}
                    style={{
                      width: '36px', height: '36px', borderRadius: '10px',
                      background: '#fef2f2', border: 'none',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '16px', cursor: 'pointer',
                    }}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default EmergencyContacts;