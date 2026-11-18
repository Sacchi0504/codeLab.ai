import 'dotenv/config';
import { initializeApp, getApps, cert, getApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

let appInstance = null;

export const initializeFirebaseAdmin = () => {
  const existingApps = getApps();
  if (existingApps.length > 0) {
    return existingApps[0];
  }

  const projectId = process.env.FIREBASE_PROJECT_ID || 'codelabai-65ea4';

  // Support local Firebase emulator
  if (process.env.USE_FIREBASE_EMULATOR === 'true' || process.env.FIRESTORE_EMULATOR_HOST) {
    appInstance = initializeApp({
      projectId
    });
    console.log(`[Firebase Admin] Initialized in emulator mode for project: ${projectId}`);
    return appInstance;
  }

  // If service account key path or JSON string provided
  if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
    try {
      let serviceAccount;
      if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY.trim().startsWith('{')) {
        serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
      } else {
        serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
      }
      appInstance = initializeApp({
        credential: cert(serviceAccount),
        projectId
      });
      console.log(`[Firebase Admin] Initialized with Service Account`);
      return appInstance;
    } catch (err) {
      console.warn(`[Firebase Admin] Could not parse service account key, falling back:`, err.message);
    }
  }

  // Fallback to project ID
  try {
    appInstance = initializeApp({
      projectId
    });
    console.log(`[Firebase Admin] Initialized with project ID: ${projectId}`);
  } catch (err) {
    console.error(`[Firebase Admin] Initialization error:`, err);
  }

  return appInstance;
};

const adminApp = initializeFirebaseAdmin();

export const adminAuth = getAuth(adminApp);
export const adminDb = getFirestore(adminApp);

/**
 * Verify Firebase ID Token securely on server-side
 */
export const verifyFirebaseToken = async (idToken) => {
  if (!idToken) {
    throw new Error('No authentication token provided');
  }
  return await adminAuth.verifyIdToken(idToken);
};

/**
 * Check if user is a member of the requested room
 */
export const verifyRoomMembership = async (roomId, uid) => {
  if (!roomId || !uid) return false;
  try {
    const memberDoc = await adminDb.collection('rooms').doc(roomId).collection('members').doc(uid).get();
    return memberDoc.exists;
  } catch (err) {
    console.warn('[Firebase Admin] verifyRoomMembership error:', err.message);
    return false;
  }
};

export default {
  adminAuth,
  adminDb,
  verifyFirebaseToken,
  verifyRoomMembership
};
