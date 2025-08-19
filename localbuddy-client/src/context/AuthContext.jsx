import React, { createContext, useContext, useMemo, useState, useEffect } from 'react';
import { getAuthState, logout as doLogout } from '../api/auth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const initial = getAuthState();
  const [token, setToken] = useState(initial.token);
  const [role, setRole] = useState(initial.role);
  const [email, setEmail] = useState(initial.email);

  useEffect(() => {
    const { token: t, role: r, email: e } = getAuthState();
    setToken(t);
    setRole(r);
    setEmail(e);
  }, []);

  const value = useMemo(() => ({
    token,
    role,
    email,
    setAuthState: ({ token: t, role: r, email: e }) => {
      setToken(t); setRole(r); setEmail(e);
    },
    logout: () => {
      doLogout();
      setToken(null);
      setRole(null);
      setEmail(null);
    }
  }), [token, role, email]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}


