import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  serverTimestamp 
} from 'firebase/firestore';
import { User } from 'firebase/auth';
import { db } from '../config/firebase';
import { UserProfile } from '../types/firebase';

export const getUserProfile = async (userId: string): Promise<UserProfile | null> => {
  if (!userId) return null;
  try {
    const userRef = doc(db, 'users', userId);
    const snap = await getDoc(userRef);
    if (!snap.exists()) return null;
    return snap.data() as UserProfile;
  } catch (err) {
    console.warn('[user.service] getUserProfile offline or error:', err);
    return null;
  }
};

export const ensureUserProfile = async (
  user: User, 
  additionalData?: Partial<UserProfile>
): Promise<UserProfile> => {
  const profile: UserProfile = {
    userId: user.uid,
    email: user.email || '',
    displayName: additionalData?.displayName || user.displayName || user.email?.split('@')[0] || 'Developer',
    username: additionalData?.username || user.email?.split('@')[0] || `dev_${user.uid.slice(0, 6)}`,
    avatarUrl: user.photoURL || `https://api.dicebear.com/7.x/identicon/svg?seed=${user.uid}`,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    ...additionalData
  };

  try {
    const userRef = doc(db, 'users', user.uid);
    await setDoc(userRef, profile, { merge: true });
  } catch (err) {
    console.warn('[user.service] Error persisting user profile in Firestore (will sync when online):', err);
  }

  return profile;
};

export const updateUserProfile = async (
  userId: string, 
  data: Partial<UserProfile>
): Promise<void> => {
  try {
    const userRef = doc(db, 'users', userId);
    await updateDoc(userRef, {
      ...data,
      updatedAt: serverTimestamp()
    });
  } catch (err) {
    console.warn('[user.service] updateUserProfile error:', err);
  }
};

export default {
  getUserProfile,
  ensureUserProfile,
  updateUserProfile
};
