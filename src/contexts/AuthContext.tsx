import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'reader' | 'journalist' | 'citizen_reporter';
  isVerified: boolean;
  points: number;
  interests: string[];
  subscription: 'free' | 'premium' | 'pro';
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, userData?: Partial<User>) => Promise<void>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string, userData?: Partial<User>) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const defaultUser: User = {
      id: '1',
      name: userData?.name || 'John Doe',
      email,
      role: userData?.role || 'reader',
      isVerified: userData?.role === 'journalist',
      points: 0,
      interests: userData?.interests || [],
      subscription: 'free',
      avatar: `https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop`
    };

    setUser({ ...defaultUser, ...userData });
  };

  const logout = () => {
    setUser(null);
  };

  const updateUser = (updates: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...updates });
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser }}>
      {children}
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