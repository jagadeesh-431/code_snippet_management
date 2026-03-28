import React, { useState, useEffect } from 'react';
import * as snippetService from '../utils/snippetService';
import { AuthContext } from './authContext';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem('token');
      const storedUser = localStorage.getItem('user');

      if (storedToken) {
        setToken(storedToken);
      }

      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch {
          localStorage.removeItem('user');
        }
      }

      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (email, password) => {
    const response = await snippetService.loginUser({ email, password });
    const { token: newToken, id, name } = response.data.data;

    setToken(newToken);
    setUser({ id, name, email });

    localStorage.setItem('token', newToken);
    localStorage.setItem('user', JSON.stringify({ id, name, email }));

    return response.data;
  };

  const register = async (name, email, password) => {
    const response = await snippetService.registerUser({ name, email, password });
    const { token: newToken, id } = response.data.data;

    setToken(newToken);
    setUser({ id, name, email });

    localStorage.setItem('token', newToken);
    localStorage.setItem('user', JSON.stringify({ id, name, email }));

    return response.data;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
