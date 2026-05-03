'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '@/types';
import { useRouter } from 'next/navigation';

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string, role?: User['role']) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

interface DemoUser extends User {
  password: string;
}

const DEMO_USERS: DemoUser[] = [
  // Students
  { id: '1', username: '1001', password: '1001', name: 'Naman Singh', role: 'student', classSection: '12-D', admissionNo: '4466', mobile: '7088117326', feePaid: true },
  { id: '2', username: '1002', password: '1002', name: 'Rahul Sharma', role: 'student', classSection: '11-A', admissionNo: '4467', mobile: '9876543210', feePaid: false },
  { id: '3', username: '1003', password: '1003', name: 'Priya Gupta', role: 'student', classSection: '10-B', admissionNo: '4468', mobile: '9876543211', feePaid: true },
  { id: '4', username: '1004', password: '1004', name: 'Amit Verma', role: 'student', classSection: '12-C', admissionNo: '4469', mobile: '9876543212', feePaid: true },
  { id: '5', username: '1005', password: '1005', name: 'Sneha Joshi', role: 'student', classSection: '9-A', admissionNo: '4470', mobile: '9876543213', feePaid: false },
  
  // Admins
  { id: 'a1', username: 'admin', password: 'admin123', name: 'Super Admin', role: 'super_admin' },
  { id: 'a2', username: 'semiadmin', password: 'semi123', name: 'Semi Admin', role: 'semi_admin' },
];

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const getStoredUser = (): User | null => {
  if (typeof window === 'undefined') return null;

  const savedUser = localStorage.getItem('auth_user');
  return savedUser ? JSON.parse(savedUser) : null;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(getStoredUser);
  const router = useRouter();

  const login = async (username: string, password: string, role?: User['role']): Promise<boolean> => {
    // Simulated network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const trimmedUsername = username.trim();
    const trimmedPassword = password.trim();
    const foundUser = DEMO_USERS.find(
      u => u.username === trimmedUsername &&
           u.password === trimmedPassword &&
           (!role || u.role === role)
    );

    if (foundUser) {
      const authenticatedUser: User = {
        id: foundUser.id,
        username: foundUser.username,
        name: foundUser.name,
        role: foundUser.role,
        classSection: foundUser.classSection,
        subject: foundUser.subject,
        admissionNo: foundUser.admissionNo,
        mobile: foundUser.mobile,
        feePaid: foundUser.feePaid,
      };
      setUser(authenticatedUser);
      localStorage.setItem('auth_user', JSON.stringify(authenticatedUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('auth_user');
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading: false }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
