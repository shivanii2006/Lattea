import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('lattea_user');
    const savedToken = localStorage.getItem('lattea_token');
    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
      setToken(savedToken);
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const data = await api.login(email, password);
      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('lattea_user', JSON.stringify(data.user));
      localStorage.setItem('lattea_token', data.token);
      return data.user;
    } catch (e) {
      console.error(e);
      throw e;
    }
  };

  const register = async (username, email, password) => {
    try {
      const data = await api.register(username, email, password);
      // Auto login after registration
      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('lattea_user', JSON.stringify(data.user));
      localStorage.setItem('lattea_token', data.token);
      return data.user;
    } catch (e) {
      console.error(e);
      throw e;
    }
  };

  const logout = async () => {
    try {
      await api.logout(token);
    } catch (e) {
      console.warn("Backend logout failed or was offline", e);
    } finally {
      setUser(null);
      setToken(null);
      setOrders([]);
      localStorage.removeItem('lattea_user');
      localStorage.removeItem('lattea_token');
    }
  };

  const fetchOrders = async () => {
    if (!token) return;
    try {
      const userOrders = await api.getUserOrders(token);
      setOrders(userOrders);
    } catch (e) {
      console.error("Failed to fetch user orders", e);
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      token,
      orders,
      loading,
      login,
      register,
      logout,
      fetchOrders
    }}>
      {children}
    </AuthContext.Provider>
  );
};
