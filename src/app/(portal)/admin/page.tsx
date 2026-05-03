'use client';

import { useAuth } from '@/context/AuthContext';
import { useData } from '@/context/DataContext';
import Link from 'next/link';
import { Users, Bell, Settings as SettingsIcon, GraduationCap, MessageCircle, UserCircle } from 'lucide-react';

export default function AdminDashboard() {
  const { user } = useAuth();
  const { notices } = useData();

  if (!user) return null;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h1 className="text-2xl font-bold text-white mb-6">Admin Dashboard</h1>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-card border border-muted rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
             <div className="w-12 h-12 bg-blue-500/10 text-blue-500 rounded-lg flex items-center justify-center">
                <Users size={24} />
             </div>
             <span className="text-2xl font-bold text-white">5</span>
          </div>
          <p className="text-sm text-muted-foreground font-medium">Total Students</p>
        </div>
        
        <div className="bg-card border border-muted rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
             <div className="w-12 h-12 bg-emerald-500/10 text-emerald-500 rounded-lg flex items-center justify-center">
                <GraduationCap size={24} />
             </div>
             <span className="text-2xl font-bold text-white">2</span>
          </div>
          <p className="text-sm text-muted-foreground font-medium">Total Teachers</p>
        </div>
        
        <div className="bg-card border border-muted rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
             <div className="w-12 h-12 bg-purple-500/10 text-purple-500 rounded-lg flex items-center justify-center">
                <Bell size={24} />
             </div>
             <span className="text-2xl font-bold text-white">{notices.length}</span>
          </div>
          <p className="text-sm text-muted-foreground font-medium">Active Notices</p>
        </div>
      </div>

      <h2 className="text-xl font-bold text-white mb-6">Management</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link href="/admin/students" className="bg-card border border-muted rounded-xl p-6 shadow-sm hover:border-primary transition-colors group">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <Users size={20} />
            </div>
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">Students</h3>
          <p className="text-sm text-muted-foreground">Manage student records and admissions.</p>
        </Link>

        <Link href="/admin/notices" className="bg-card border border-muted rounded-xl p-6 shadow-sm hover:border-primary transition-colors group">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <Bell size={20} />
            </div>
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">Notice Board</h3>
          <p className="text-sm text-muted-foreground">Publish circulars and news.</p>
        </Link>

        {user.role === 'super_admin' && (
          <Link href="/admin/fees" className="bg-card border border-muted rounded-xl p-6 shadow-sm hover:border-primary transition-colors group">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Student Fees</h3>
            <p className="text-sm text-muted-foreground">Track and manage fee payments.</p>
          </Link>
        )}

        {user.role === 'super_admin' && (
          <Link href="/admin/notes" className="bg-card border border-muted rounded-xl p-6 shadow-sm hover:border-primary transition-colors group">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Notes & Remarks</h3>
            <p className="text-sm text-muted-foreground">Manage student internal remarks.</p>
          </Link>
        )}

        {user.role === 'super_admin' && (
          <Link href="/admin/teachers" className="bg-card border border-muted rounded-xl p-6 shadow-sm hover:border-primary transition-colors group">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <GraduationCap size={20} />
              </div>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Teachers</h3>
            <p className="text-sm text-muted-foreground">Manage teaching staff timetables.</p>
          </Link>
        )}

        {user.role === 'super_admin' && (
          <Link href="/admin/popup" className="bg-card border border-muted rounded-xl p-6 shadow-sm hover:border-primary transition-colors group">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <MessageCircle size={20} />
              </div>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Exam Popup</h3>
            <p className="text-sm text-muted-foreground">Configure global exam notification.</p>
          </Link>
        )}

        {user.role === 'super_admin' && (
          <Link href="/admin/settings" className="bg-card border border-muted rounded-xl p-6 shadow-sm hover:border-primary transition-colors group">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <SettingsIcon size={20} />
              </div>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Settings</h3>
            <p className="text-sm text-muted-foreground">Configure global coaching parameters.</p>
          </Link>
        )}

        {user.role === 'super_admin' && (
          <Link href="/admin/semi-admins" className="bg-card border border-muted rounded-xl p-6 shadow-sm hover:border-primary transition-colors group">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <UserCircle size={20} />
              </div>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Semi Admins</h3>
            <p className="text-sm text-muted-foreground">Manage administrative staff.</p>
          </Link>
        )}
      </div>
    </div>
  );
}
