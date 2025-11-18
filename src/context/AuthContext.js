import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem('user');
        if (raw) setUser(JSON.parse(raw));
      } catch (e) {
        console.warn('Failed reading user from storage', e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const signUp = async ({ email, password }) => {
    const newUser = { email, token: 'local-demo-token' };
    await AsyncStorage.setItem('user', JSON.stringify(newUser));
    setUser(newUser);
  };

  const signIn = async ({ email, password }) => {
    const raw = await AsyncStorage.getItem('user');
    if (raw) {
      const stored = JSON.parse(raw);
      if (stored.email === email) {
        setUser(stored);
        return;
      }
    }
    const newUser = { email, token: 'local-demo-token' };
    await AsyncStorage.setItem('user', JSON.stringify(newUser));
    setUser(newUser);
  };

  const signOut = async () => {
    await AsyncStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};
