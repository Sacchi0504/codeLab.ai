import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signInWithPopup, 
  GoogleAuthProvider, 
  GithubAuthProvider, 
  signOut as firebaseSignOut, 
  sendPasswordResetEmail, 
  sendEmailVerification, 
  onAuthStateChanged,
  updateProfile,
  User
} from 'firebase/auth';
import { auth } from '../config/firebase';
import { ensureUserProfile, getUserProfile } from './user.service';
import { UserProfile } from '../types/firebase';

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

const githubProvider = new GithubAuthProvider();

export const registerWithEmailPassword = async (
  email: string, 
  pass: string, 
  displayName: string,
  username?: string
): Promise<{ user: User; profile: UserProfile }> => {
  const cred = await createUserWithEmailAndPassword(auth, email, pass);
  if (displayName) {
    try {
      await updateProfile(cred.user, { displayName });
    } catch (e) {
      console.warn('[auth.service] updateProfile warning:', e);
    }
  }
  let profile: UserProfile;
  try {
    profile = await ensureUserProfile(cred.user, {
      displayName: displayName || email.split('@')[0],
      username: username || email.split('@')[0]
    });
  } catch (err) {
    console.warn('[auth.service] ensureUserProfile warning:', err);
    profile = {
      userId: cred.user.uid,
      email: cred.user.email || email,
      displayName: displayName || email.split('@')[0],
      username: username || email.split('@')[0],
      avatarUrl: `https://api.dicebear.com/7.x/identicon/svg?seed=${cred.user.uid}`
    };
  }
  return { user: cred.user, profile };
};

export const loginWithEmailPassword = async (
  email: string, 
  pass: string
): Promise<{ user: User; profile: UserProfile | null }> => {
  const cred = await signInWithEmailAndPassword(auth, email, pass);
  let profile: UserProfile | null = null;
  try {
    profile = await getUserProfile(cred.user.uid);
  } catch {}
  if (!profile) {
    try {
      profile = await ensureUserProfile(cred.user);
    } catch {}
  }
  return { user: cred.user, profile };
};

export const loginWithGoogle = async (): Promise<{ user: User; profile: UserProfile }> => {
  const cred = await signInWithPopup(auth, googleProvider);
  let profile: UserProfile;
  try {
    profile = await ensureUserProfile(cred.user, {
      displayName: cred.user.displayName || cred.user.email?.split('@')[0] || 'Developer',
      username: cred.user.email?.split('@')[0] || `user_${cred.user.uid.slice(0, 6)}`
    });
  } catch {
    profile = {
      userId: cred.user.uid,
      email: cred.user.email || '',
      displayName: cred.user.displayName || 'Developer',
      username: cred.user.email?.split('@')[0] || `user_${cred.user.uid.slice(0, 6)}`,
      avatarUrl: cred.user.photoURL || `https://api.dicebear.com/7.x/identicon/svg?seed=${cred.user.uid}`
    };
  }
  return { user: cred.user, profile };
};

export const loginWithGithub = async (): Promise<{ user: User; profile: UserProfile }> => {
  const cred = await signInWithPopup(auth, githubProvider);
  let profile: UserProfile;
  try {
    profile = await ensureUserProfile(cred.user, {
      displayName: cred.user.displayName || cred.user.email?.split('@')[0] || 'Developer',
      username: cred.user.email?.split('@')[0] || `user_${cred.user.uid.slice(0, 6)}`
    });
  } catch {
    profile = {
      userId: cred.user.uid,
      email: cred.user.email || '',
      displayName: cred.user.displayName || 'Developer',
      username: cred.user.email?.split('@')[0] || `user_${cred.user.uid.slice(0, 6)}`,
      avatarUrl: cred.user.photoURL || `https://api.dicebear.com/7.x/identicon/svg?seed=${cred.user.uid}`
    };
  }
  return { user: cred.user, profile };
};

export const logout = async (): Promise<void> => {
  await firebaseSignOut(auth);
};

export const resetPassword = async (email: string): Promise<void> => {
  await sendPasswordResetEmail(auth, email);
};

export const verifyEmail = async (): Promise<void> => {
  if (auth.currentUser) {
    await sendEmailVerification(auth.currentUser);
  }
};

export const getAuthToken = async (forceRefresh = false): Promise<string | null> => {
  if (!auth.currentUser) return null;
  return await auth.currentUser.getIdToken(forceRefresh);
};

export const subscribeToAuthState = (
  callback: (user: User | null) => void
) => {
  return onAuthStateChanged(auth, callback);
};

export default {
  registerWithEmailPassword,
  loginWithEmailPassword,
  loginWithGoogle,
  loginWithGithub,
  logout,
  resetPassword,
  verifyEmail,
  getAuthToken,
  subscribeToAuthState
};
