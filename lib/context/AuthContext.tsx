'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => void;
  signup: (email: string, password: string, username: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if user is logged in from localStorage
    const storedUser = localStorage.getItem('anybet_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const login = (email: string, password: string) => {
    // Mock login - in real app, this would call an API
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    void password;
    const mockUser: User = {
      id: '1',
      username: 'Alex Johnson',
      handle: '@alexj',
      email,
    };
    setUser(mockUser);
    setIsAuthenticated(true);
    localStorage.setItem('anybet_user', JSON.stringify(mockUser));
  };

  const signup = (email: string, password: string, username: string) => {
    // Mock signup - in real app, this would call an API
    const mockUser: User = {
      id: Date.now().toString(),
      username,
      handle: `@${username.toLowerCase().replace(/\s/g, '')}`,
      email,
    };
    setUser(mockUser);
    setIsAuthenticated(true);
    localStorage.setItem('anybet_user', JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('anybet_user');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

