import React, { createContext, useContext, useState, useEffect } from 'react';
import { loginUser, registerUser } from '../api/authApi';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('ecoquest_user');
    const token = localStorage.getItem('ecoquest_token');
    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const persistSession = (data) => {
    const userInfo = {
      id: data.userId,
      fullName: data.fullName,
      email: data.email,
      role: data.role,
      totalPoints: data.totalPoints,
      level: data.level,
    };
    localStorage.setItem('ecoquest_token', data.token);
    localStorage.setItem('ecoquest_user', JSON.stringify(userInfo));
    setUser(userInfo);
    return userInfo;
  };

  const login = async (email, password) => {
    const res = await loginUser({ email, password });
    return persistSession(res.data.data);
  };

  const register = async (payload) => {
    const res = await registerUser(payload);
    return persistSession(res.data.data);
  };

  const logout = () => {
    localStorage.removeItem('ecoquest_token');
    localStorage.removeItem('ecoquest_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
