// app/context/AuthContext.js
'use client';
import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check localStorage for session
    const session = localStorage.getItem('auth-session');
    if (session) {
      setUser(JSON.parse(session));
    }
    setLoading(false);
  }, []);

  const login = (username, password) => {
    // Credentials from env (injected at build time)
    const envUser = process.env.NEXT_PUBLIC_ADMIN_USER || process.env.ADMIN_USER;
    const envPass = process.env.NEXT_PUBLIC_ADMIN_PASS || process.env.ADMIN_PASS;
    if (username === envUser && password === envPass) {
      setUser({ username });
      localStorage.setItem('auth-session', JSON.stringify({ username }));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('auth-session');
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
