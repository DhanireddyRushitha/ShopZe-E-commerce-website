import React, { createContext, useState, useEffect, useContext } from 'react';
import { apiService } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Load stored session on initialization
    const storedUser = localStorage.getItem('shopze_current_user');
    const storedToken = localStorage.getItem('shopze_token');
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      setToken(storedToken);
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiService.login(email, password);
      const { user: loggedUser, token: sessionToken } = response.data;
      
      setUser(loggedUser);
      setToken(sessionToken);
      localStorage.setItem('shopze_current_user', JSON.stringify(loggedUser));
      localStorage.setItem('shopze_token', sessionToken);
      return loggedUser;
    } catch (err) {
      setError(err.message || 'Login failed');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (name, email, password) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiService.signup(name, email, password);
      const { user: newUser, token: sessionToken } = response.data;
      
      setUser(newUser);
      setToken(sessionToken);
      localStorage.setItem('shopze_current_user', JSON.stringify(newUser));
      localStorage.setItem('shopze_token', sessionToken);
      return newUser;
    } catch (err) {
      setError(err.message || 'Registration failed');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('shopze_current_user');
    localStorage.removeItem('shopze_token');
  };

  const clearError = () => setError(null);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        error,
        login,
        signup,
        logout,
        clearError,
        isAuthenticated: !!token,
        isAdmin: user?.role === 'admin',
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
