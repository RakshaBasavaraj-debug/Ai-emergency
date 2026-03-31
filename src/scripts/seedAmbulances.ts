/**
 * Seed script to populate Firestore with sample ambulance data.
 * Run with: npx tsx src/scripts/seedAmbulances.ts
 */
import { initializeApp } from 'firebase/app';
import { getFirestore, doc, setDoc } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDsisWpZnBkAgAPbVpRFdhwMx_ygfgKFWc",
  authDomain: "ai-emergency.firebaseapp.com",
  projectId: "ai-emergency",
  storageBucket: "ai-emergency.firebasestorage.app",
  messagingSenderId: "242094528824",
  appId: "1:242094528824:web:d10a546034c281e85749cd",
  measurementId: "G-2X7KXWKL4W"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const ambulances = [
  {
    id: 'amb-001',
    name: 'Manipal Ambulance Unit-1',
    latitude: 12.9720,
    longitude: 77.6010,
    available: true,
    phone: '080-25025555',
    vehicleNumber: 'KA-01-EA-1234',
  },
  {
    id: 'amb-002',
    name: 'Apollo Emergency Rescue',
    latitude: 12.9650,
    longitude: 77.5900,
    available: true,
    phone: '080-66215555',
    vehicleNumber: 'KA-01-EB-5678',
  },
  {
    id: 'amb-003',
    name: 'Fortis Rapid Response',
    latitude: 12.9700,
    longitude: 77.7480,
    available: true,
    phone: '080-66214444',
    vehicleNumber: 'KA-05-MC-9012',
  },
  {
    id: 'amb-004',
    name: 'Narayana ALS Unit',
    latitude: 12.8430,
    longitude: 77.6960,
    available: true,
    phone: '080-71223333',
    vehicleNumber: 'KA-03-ND-3456',
  },
  {
    id: 'amb-005',
    name: 'St. John\'s Emergency Van',
    latitude: 12.9360,
    longitude: 77.6250,
    available: true,
    phone: '080-22065888',
    vehicleNumber: 'KA-01-SJ-7890',
  },
  {
    id: 'amb-006',
    name: 'Columbia Asia Ambulance',
    latitude: 12.9180,
    longitude: 77.7150,
    available: true,
    phone: '080-67066777',
    vehicleNumber: 'KA-05-CA-2345',
  },
  {
    id: 'amb-007',
    name: '108 Emergency Services',
    latitude: 12.9800,
    longitude: 77.5800,
    available: true,
    phone: '108',
    vehicleNumber: 'KA-01-GV-1080',
  },
  {
    id: 'amb-008',
    name: 'BGS Gleneagles Ambulance',
    latitude: 12.9090,
    longitude: 77.4870,
    available: true,
    phone: '080-67161717',
    vehicleNumber: 'KA-01-BG-6789',
  },
  {
    id: 'amb-009',
    name: 'Aster CMI Rapid Unit',
    latitude: 13.0365,
    longitude: 77.5980,
    available: true,
    phone: '080-67172727',
    vehicleNumber: 'KA-04-AC-4321',
  },
  {
    id: 'amb-010',
    name: 'Sakra World ALS Van',
    latitude: 12.9600,
    longitude: 77.7510,
    available: false,
    phone: '080-68171111',
    vehicleNumber: 'KA-05-SW-8765',
  },
  {
    id: 'amb-011',
    name: 'Max Super Ambulance',
    latitude: 12.9120,
    longitude: 77.5860,
    available: true,
    phone: '080-66207777',
    vehicleNumber: 'KA-01-MX-5432',
  },
  {
    id: 'amb-012',
    name: 'Red Cross BLS Unit',
    latitude: 12.9550,
    longitude: 77.6100,
    available: true,
    phone: '080-25551234',
    vehicleNumber: 'KA-01-RC-1111',
  },
];

async function seed() {
  console.log('🚑 Seeding ambulance data into Firestore...\n');

  for (const amb of ambulances) {
    const { id, ...data } = amb;
    await setDoc(doc(db, 'ambulances', id), data);
    console.log(`  ✅ ${amb.name} (${amb.vehicleNumber}) — ${amb.available ? 'Available' : 'Unavailable'}`);
  }

  console.log(`\n🎉 Done! ${ambulances.length} ambulances seeded successfully.`);
  process.exit(0);
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
