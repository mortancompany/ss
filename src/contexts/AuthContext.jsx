import React, { createContext, useContext, useState, useEffect } from 'react';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc, increment } from 'firebase/firestore';
import { db } from '../firebase';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || '';
const API = `${BACKEND_URL}/api`;

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const auth = getAuth();

  const processUser = (userData) => {
    if (userData && (userData.email === 'admin@gazete.com' || userData.email === 'mortanasweb@gmail.com' || userData.role === 'admin')) {
      userData.role = 'admin';
      userData.membership = 'premium_plus';
    }
    return userData;
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          // Send token to our server for Gemini/Stripe functionality
          const token = await firebaseUser.getIdToken();
          axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

          // Fetch user doc
          const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
          if (userDoc.exists()) {
            setUser(processUser({ user_id: firebaseUser.uid, ...userDoc.data() }));
          } else {
            // New user via Google or something
            const userData = {
              email: firebaseUser.email,
              name: firebaseUser.displayName || firebaseUser.email.split('@')[0],
              credits: 50,
              status: 'active',
              createdAt: new Date().toISOString()
            };
            await setDoc(doc(db, 'users', firebaseUser.uid), userData);
            setUser(processUser({ user_id: firebaseUser.uid, ...userData }));
          }
        } catch (err) {
          console.warn("Could not fetch user profile from Firestore:", err);
          // Fallback to minimal user object if Firestore is down/offline
          setUser(processUser({
            user_id: firebaseUser.uid,
            email: firebaseUser.email,
            name: firebaseUser.displayName || (firebaseUser.email ? firebaseUser.email.split('@')[0] : 'User'),
            credits: 50,
            status: 'offline_mode'
          }));
        }
      } else {
        delete axios.defaults.headers.common['Authorization'];
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email, password) => {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    let data = {
      email: cred.user.email || email,
      name: cred.user.displayName || email.split('@')[0],
      credits: 50,
      status: 'active',
      createdAt: new Date().toISOString()
    };
    
    try {
      const userDocRef = doc(db, 'users', cred.user.uid);
      const userDoc = await getDoc(userDocRef);
      if (userDoc.exists()) {
        data = userDoc.data();
      } else {
        await setDoc(userDocRef, data);
      }
    } catch (err) {
      console.warn("Firestore error during login (offline mode or permission issue):", err);
    }

    const userData = processUser({ user_id: cred.user.uid, ...data });
    setUser(userData);
    return userData;
  };

  const register = async (email, password, name) => {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    const userData = {
      email,
      name,
      credits: 50,
      status: 'active',
      createdAt: new Date().toISOString()
    };
    try {
      await setDoc(doc(db, 'users', cred.user.uid), userData);
    } catch (err) {
      console.warn("Firestore error during register (offline mode or permission issue):", err);
    }
    const finalUser = processUser({ user_id: cred.user.uid, ...userData });
    setUser(finalUser);
    return finalUser;
  };

  const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
    // onAuthStateChanged handles the rest
  };

  const exchangeGoogleSession = async () => {
    // Left for compatibility, not needed with signInWithPopup
  };

  const logout = async () => {
    await signOut(auth);
    setUser(null);
  };

  const refreshUser = async () => {
    if (auth.currentUser) {
      const userDoc = await getDoc(doc(db, 'users', auth.currentUser.uid));
      if (userDoc.exists()) {
        setUser(processUser({ user_id: auth.currentUser.uid, ...userDoc.data() }));
      }
    }
  };

  const deductCredits = async (amount) => {
    if (auth.currentUser && amount > 0) {
      try {
        await setDoc(doc(db, 'users', auth.currentUser.uid), {
          credits: increment(-amount)
        }, { merge: true });
        await refreshUser();
      } catch (err) {
        console.warn("Failed to deduct credits (offline mode or permission):", err);
      }
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      login,
      register,
      loginWithGoogle,
      exchangeGoogleSession,
      logout,
      refreshUser,
      deductCredits
    }}>
      {children}
    </AuthContext.Provider>
  );
};
