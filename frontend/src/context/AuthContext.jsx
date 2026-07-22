/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  const handleLogoutClean = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  // Initialize and check auth status on mount
  useEffect(() => {
    const initAuth = async () => {
      const savedToken = localStorage.getItem('token');
      if (savedToken) {
        try {
          const response = await api.get('/auth/profile');
          if (response.data?.success) {
            setUser(response.data.data.user);
            setToken(savedToken);
          } else {
            handleLogoutClean();
          }
        } catch {
          handleLogoutClean();
        }
      } else {
        handleLogoutClean();
      }
      setLoading(false);
    };

    initAuth();

    // Listen to global 401 logout events from Axios interceptor
    const handleGlobalLogout = () => {
      handleLogoutClean();
    };

    window.addEventListener('auth-logout', handleGlobalLogout);
    return () => {
      window.removeEventListener('auth-logout', handleGlobalLogout);
    };
  }, []);

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token: receivedToken, user: receivedUser } = response.data.data;
      localStorage.setItem('token', receivedToken);
      setToken(receivedToken);
      setUser(receivedUser);
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || { message: 'Failed to connect to the server.' };
    }
  };

  const register = async (name, email, password) => {
    try {
      const response = await api.post('/auth/register', { name, email, password });
      if (response.data?.success) {
        // Automatically authenticate user after registration
        const loginResponse = await api.post('/auth/login', { email, password });
        const { token: receivedToken, user: receivedUser } = loginResponse.data.data;
        localStorage.setItem('token', receivedToken);
        setToken(receivedToken);
        setUser(receivedUser);
        return loginResponse.data;
      }
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || { message: 'Failed to connect to the server.' };
    }
  };

  const logout = () => {
    handleLogoutClean();
  };

  const value = {
    user,
    token,
    loading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
