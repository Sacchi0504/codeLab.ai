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
  const userRef = doc(db, 'users', userId);
  const snap = await getDoc(userRef);
  if (!snap.exists()) return null;
  return snap.data() as UserProfile;
};

export const ensureUserProfile = async (
  user: User, 
  additionalData?: Partial<UserProfile>
): Promise<UserProfile> => {
  const userRef = doc(db, 'users', user.uid);
  const snap = await getDoc(userRef);

  if (!snap.exists()) {
    const newProfile: UserProfile = {
      userId: user.uid,
      email: user.email || '',
      displayName: additionalData?.displayName || user.displayName || user.email?.split('@')[0] || 'Developer',
      username: additionalData?.username || user.email?.split('@')[0] || `dev_${user.uid.slice(0, 6)}`,
      avatarUrl: user.photoURL || `https://api.dicebear.com/7.x/identicon/svg?seed=${user.uid}`,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };
    await setDoc(userRef, newProfile);
    return newProfile;
  }

  const existing = snap.data() as UserProfile;
  if (additionalData && Object.keys(additionalData).length > 0) {
    await updateDoc(userRef, {
      ...additionalData,
      updatedAt: serverTimestamp()
    });
    return { ...existing, ...additionalData };
  }

  return existing;
};

export const updateUserProfile = async (
  userId: string, 
  data: Partial<UserProfile>
): Promise<void> => {
  const userRef = doc(db, 'users', userId);
  await updateDoc(userRef, {
    ...data,
    updatedAt: serverTimestamp()
  });
};

export default {
  getUserProfile,
  ensureUserProfile,
  updateUserProfile
};
