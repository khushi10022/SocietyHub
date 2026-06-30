import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getMe } from '../utils/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('sh_user') || 'null'));
  const [token, setToken] = useState(localStorage.getItem('sh_token') || null);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    const t = localStorage.getItem('sh_token');
    if (!t) { setLoading(false); return; }
    try {
      const res = await getMe();
      setUser(res.data.data);
      localStorage.setItem('sh_user', JSON.stringify(res.data.data));
    } catch (e) {
      // Keep cached user if offline / backend unavailable
    }
    setLoading(false);
  }, []);

  useEffect(() => { refreshUser(); }, [refreshUser]);

  const loginUser = (userData, tok) => {
    setUser(userData);
    setToken(tok);
    localStorage.setItem('sh_user', JSON.stringify(userData));
    localStorage.setItem('sh_token', tok);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('sh_user');
    localStorage.removeItem('sh_token');
  };

  const isOwner = user?.role === 'owner';
  const isResident = user?.role === 'resident';
  const isAuthenticated = !!user && !!token;

  return (
    <AuthContext.Provider value={{ user, token, loading, loginUser, logout, isOwner, isResident, isAuthenticated, refreshUser, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
