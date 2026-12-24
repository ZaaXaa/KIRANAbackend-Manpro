import React, { createContext, useContext, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('kirana_user') || 'null');
    } catch {
      return null;
    }
  });

  const login = async (email, password) => {
    try {
      const res = await api.post('/auth/login', { email, password });
      const token = res.data?.token || res.data?.data?.token;
      const profile = res.data?.user || res.data?.data?.user;
      if (token) localStorage.setItem('kirana_token', token);
      if (profile) {
        localStorage.setItem('kirana_user', JSON.stringify(profile));
        setUser(profile);
      }
      return { ok: true, user: profile };
    } catch (err) {
      const message =
        err?.response?.data?.message || err?.message || 'Login gagal. Periksa email dan kata sandi.';
      return { ok: false, error: message };
    }
  };

  const register = async (name, email, password, interest = 'Budaya & Seni') => {
    try {
      const res = await api.post('/auth/register', {
        name,
        email,
        password,
        consent_pdp: true,
      });
      const token = res.data?.token || res.data?.data?.token;
      const profile = res.data?.user || res.data?.data?.user || { name, email, role: 'peserta', interest };
      if (token) localStorage.setItem('kirana_token', token);
      localStorage.setItem('kirana_user', JSON.stringify(profile));
      setUser(profile);
      return { ok: true, user: profile };
    } catch (err) {
      const message =
        err?.response?.data?.message || err?.message || 'Registrasi gagal. Periksa kembali data Anda.';
      return { ok: false, error: message };
    }
  };

  const logout = () => {
    localStorage.removeItem('kirana_token');
    localStorage.removeItem('kirana_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: Boolean(user) }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth harus digunakan di dalam AuthProvider');
  return ctx;
}
