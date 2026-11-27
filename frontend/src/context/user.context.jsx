import React, { createContext, useState, useEffect } from 'react';
import { 
  subscribeToAuthState, 
  loginWithEmailPassword, 
  registerWithEmailPassword, 
  loginWithGoogle, 
  loginWithGoogleRedirect,
  loginWithGithub, 
  loginWithGithubRedirect,
  checkRedirectResult,
  logout as authLogout, 
  resetPassword,
  getAuthToken
} from '../services/auth.service';
import { getUserProfile } from '../services/user.service';

export const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(null);

  useEffect(() => {
    // 1. Check for pending redirect sign-in result from Google/GitHub
    checkRedirectResult()
      .then(async (result) => {
        if (result && result.user) {
          console.info('[UserContext] Resolved redirect sign-in for:', result.user.email);
          setUser(result.user);
          if (result.profile) setProfile(result.profile);
          const userToken = await result.user.getIdToken();
          setToken(userToken);
          localStorage.setItem('token', userToken);
        }
      })
      .catch((err) => {
        console.warn('[UserContext] checkRedirectResult error:', err);
      });

    // 2. Continuous Auth State Listener
    const unsubscribe = subscribeToAuthState(async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        try {
          const userToken = await firebaseUser.getIdToken();
          setToken(userToken);
          localStorage.setItem('token', userToken);

          const userProfile = await getUserProfile(firebaseUser.uid);
          setProfile(userProfile || {
            userId: firebaseUser.uid,
            email: firebaseUser.email || '',
            displayName: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Developer',
            username: firebaseUser.email?.split('@')[0] || `user_${firebaseUser.uid.slice(0, 6)}`,
            avatarUrl: firebaseUser.photoURL || `https://api.dicebear.com/7.x/identicon/svg?seed=${firebaseUser.uid}`
          });
        } catch (err) {
          console.warn('[UserContext] Error fetching profile:', err);
        }
      } else {
        setUser(null);
        setProfile(null);
        setToken(null);
        localStorage.removeItem('token');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email, pass) => {
    const result = await loginWithEmailPassword(email, pass);
    setUser(result.user);
    if (result.profile) setProfile(result.profile);
    const idToken = await result.user.getIdToken();
    setToken(idToken);
    localStorage.setItem('token', idToken);
    return result;
  };

  const register = async (email, pass, displayName, username) => {
    const result = await registerWithEmailPassword(email, pass, displayName, username);
    setUser(result.user);
    if (result.profile) setProfile(result.profile);
    const idToken = await result.user.getIdToken();
    setToken(idToken);
    localStorage.setItem('token', idToken);
    return result;
  };

  const signInGoogle = async () => {
    const result = await loginWithGoogle();
    if (result && result.user) {
      setUser(result.user);
      if (result.profile) setProfile(result.profile);
      const idToken = await result.user.getIdToken();
      setToken(idToken);
      localStorage.setItem('token', idToken);
    }
    return result;
  };

  const signInGoogleRedirect = async () => {
    return await loginWithGoogleRedirect();
  };

  const signInGithub = async () => {
    const result = await loginWithGithub();
    if (result && result.user) {
      setUser(result.user);
      if (result.profile) setProfile(result.profile);
      const idToken = await result.user.getIdToken();
      setToken(idToken);
      localStorage.setItem('token', idToken);
    }
    return result;
  };

  const signInGithubRedirect = async () => {
    return await loginWithGithubRedirect();
  };

  const logout = async () => {
    await authLogout();
    setUser(null);
    setProfile(null);
    setToken(null);
    localStorage.removeItem('token');
  };

  const formattedUser = user ? {
    _id: user.uid,
    uid: user.uid,
    email: user.email || '',
    name: profile?.displayName || user.displayName || user.email?.split('@')[0] || 'Developer',
    displayName: profile?.displayName || user.displayName || user.email?.split('@')[0] || 'Developer',
    username: profile?.username || user.email?.split('@')[0] || 'developer',
    avatar: profile?.avatarUrl || user.photoURL || `https://api.dicebear.com/7.x/identicon/svg?seed=${user.uid}`
  } : null;

  return (
    <UserContext.Provider value={{
      user: formattedUser,
      firebaseUser: user,
      profile,
      token,
      loading,
      isAuthenticated: !!user,
      login,
      register,
      signInGoogle,
      signInGoogleRedirect,
      signInGithub,
      signInGithubRedirect,
      logout,
      resetPassword,
      getToken: getAuthToken
    }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserContext;
