import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getStoredAuth, persistAuth, clearStoredAuth } from '../utils/storage';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [authState, setAuthState] = useState(() => getStoredAuth());

  useEffect(() => {
    if (authState?.token) {
      persistAuth(authState);
    }
  }, [authState]);

  const login = (payload) => {
    setAuthState(payload);
    persistAuth(payload);
  };

  const logout = () => {
    setAuthState(null);
    clearStoredAuth();
  };

  const value = useMemo(
    () => ({
      user: authState?.user || null,
      token: authState?.token || null,
      isAuthenticated: Boolean(authState?.token),
      login,
      logout
    }),
    [authState]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within AuthProvider');
  }
  return context;
};

