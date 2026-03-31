// Firebase Messaging Service Worker
importScripts('https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.22.0/firebase-messaging-compat.js');

const firebaseConfig = {
  apiKey: "AIzaSyDsisWpZnBkAgAPbVpRFdhwMx_ygfgKFWc",
  authDomain: "ai-emergency.firebaseapp.com",
  projectId: "ai-emergency",
  storageBucket: "ai-emergency.firebasestorage.app",
  messagingSenderId: "242094528824",
  appId: "1:242094528824:web:d10a546034c281e85749cd",
  measurementId: "G-2X7KXWKL4W"
};

firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();

// Handle background messages
messaging.onBackgroundMessage((payload) => {
  console.log('[SW] Background message received:', payload);

  const notificationTitle = payload.notification?.title || '🚨 Emergency Alert';
  const notificationOptions = {
    body: payload.notification?.body || 'Emergency alert received!',
    icon: '/favicon.ico',
    badge: '/favicon.ico',
    tag: 'emergency-alert',
    requireInteraction: true, // Don't auto-dismiss
    data: payload.data,
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});

// Handle notification click
self.addEventListener('notificationclick', (event) => {
  console.log('[SW] Notification clicked:', event);
  event.notification.close();

  const data = event.notification.data;
  if (data && data.location) {
    // Open Google Maps location link
    event.waitUntil(
      clients.openWindow(data.location)
    );
  } else {
    // Open app
    event.waitUntil(
      clients.openWindow('/')
    );
  }
});