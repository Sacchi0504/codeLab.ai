import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';
import { 
  getAuth, 
  connectAuthEmulator,
  browserLocalPersistence,
  setPersistence
} from 'firebase/auth';
import { 
  getFirestore, 
  connectFirestoreEmulator,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager
} from 'firebase/firestore';
import { getStorage, connectStorageEmulator } from 'firebase/storage';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyB5qWg0AhGk9qj68oURgxUeXjlSxp5q3K0",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "codelabai-65ea4.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "codelabai-65ea4",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "codelabai-65ea4.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "906921289313",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:906921289313:web:2b00b0dea8026e10022c20",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-PLLSKBVBDP"
};

// Singleton App initialization
export const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Analytics (safely initialized in supported browser environments)
let analyticsInstance = null;
if (typeof window !== 'undefined') {
  isSupported().then(supported => {
    if (supported) {
      analyticsInstance = getAnalytics(app);
    }
  }).catch(() => {});
}
export const analytics = analyticsInstance;

// Auth with Local Persistence
export const auth = getAuth(app);
setPersistence(auth, browserLocalPersistence).catch(err => {
  console.warn("Could not set browserLocalPersistence on Firebase Auth:", err);
});

// Firestore with multi-tab persistence
let dbInstance;
try {
  dbInstance = initializeFirestore(app, {
    localCache: persistentLocalCache({
      tabManager: persistentMultipleTabManager()
    })
  });
} catch {
  dbInstance = getFirestore(app);
}
export const db = dbInstance;

// Storage
export const storage = getStorage(app);

// Local Emulator Bridge if configured
if (import.meta.env.VITE_USE_FIREBASE_EMULATOR === 'true') {
  try {
    connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
    connectFirestoreEmulator(db, '127.0.0.1', 8080);
    connectStorageEmulator(storage, '127.0.0.1', 9199);
    console.info("⚡ CodeLab AI connected to local Firebase Emulator Suite");
  } catch (emuErr) {
    console.warn("Firebase emulator already connected or connection skipped:", emuErr);
  }
}

export default { app, auth, db, storage, analytics };
