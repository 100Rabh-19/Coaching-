'use client';

import { useAuth } from '@/context/AuthContext';
import { LogOut } from 'lucide-react';

export default function ProfilePage() {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl">
      <h1 className="text-2xl font-bold text-white mb-6">My Profile</h1>

      <div className="space-y-6">
        {/* Main Profile Info */}
        <div className="bg-card border border-muted rounded-xl p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-start gap-6 border-b border-muted pb-8 mb-8">
            <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center text-primary text-4xl font-bold shrink-0 shadow-inner">
              {user.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{user.name}</h2>
              <p className="text-muted-foreground mt-1">{user.classSection || 'N/A'}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12 text-sm">
            <div className="space-y-4">
              <div>
                <p className="text-muted-foreground mb-1">Class Teacher</p>
                <p className="text-white font-medium">— Mr. R. K. Sharma</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Date of Birth</p>
                <p className="text-white font-medium">18-07-2006</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Email</p>
                <p className="text-white font-medium">naman.s@example.com</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-muted-foreground mb-1">Admission No.</p>
                <p className="text-white font-medium">{user.admissionNo || 'N/A'}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Mobile</p>
                <p className="text-white font-medium">{user.mobile || 'N/A'}</p>
              </div>
            </div>
          </div>
          
          <div className="mt-6 pt-6 border-t border-muted">
             <div>
                <p className="text-muted-foreground mb-1">Address</p>
                <p className="text-white font-medium">AE-2, 220 KV S/S Hydel Colony, Ram Nagar, Roorkee</p>
             </div>
          </div>

          <div className="mt-8 pt-6">
            <button 
              onClick={logout}
              className="bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 px-6 py-2.5 rounded-lg font-medium transition-colors flex items-center space-x-2"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Parent Details */}
        <div className="bg-card border border-muted rounded-xl p-8 shadow-sm">
          <h3 className="text-lg font-bold text-white mb-6 border-b border-muted pb-4">Parent Details</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12 text-sm">
            <div className="space-y-4">
              <div>
                <p className="text-muted-foreground mb-1">Father&apos;s Name</p>
                <p className="text-white font-medium">Rajesh Singh</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Mother&apos;s Name</p>
                <p className="text-white font-medium">Sunita Singh</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-muted-foreground mb-1">Father&apos;s Mobile</p>
                <p className="text-white font-medium">9876543210</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Mother&apos;s Mobile</p>
                <p className="text-white font-medium">9876543211</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
