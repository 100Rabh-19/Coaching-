'use client';

import { useAuth } from '@/context/AuthContext';
import { useData } from '@/context/DataContext';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export default function StudentDashboard() {
  const { user } = useAuth();
  const { notices } = useData();

  if (!user) return null;

  const studentClassNumber = user.classSection?.split('-')[0] || '';
  const studentClassTarget = `Class ${studentClassNumber}`;

  const relevantNotices = notices.filter(n => {
    if (!n.targetAudience || n.targetAudience === 'All' || n.targetAudience === 'All Students') return true;
    if (n.targetAudience === studentClassTarget) return true;
    return false;
  });

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h1 className="text-2xl font-bold text-white mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Student Profile Card */}
          <div className="bg-card border border-muted rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-6">
              <h2 className="text-lg font-semibold text-white">Student Profile</h2>
              <Link href="/profile" className="text-sm text-primary hover:text-primary/80 flex items-center transition-colors">
                View All <ChevronRight size={16} />
              </Link>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center text-primary text-3xl font-bold shrink-0">
                {user.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-xl font-bold text-white truncate">{user.name}</h3>
                <span className="inline-block px-2 py-0.5 bg-emerald-500/10 text-emerald-500 text-xs rounded border border-emerald-500/20 mt-1 mb-3">Active</span>
                <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-muted-foreground">
                  <p>Class & Section: <span className="text-white">{user.classSection || 'N/A'}</span></p>
                  <p>Admission No.: <span className="text-white">{user.admissionNo || 'N/A'}</span></p>
                  <p>Mobile: <span className="text-white">{user.mobile || 'N/A'}</span></p>
                  <p>DOB: <span className="text-white">18-07-2006</span></p>
                </div>
              </div>
            </div>
          </div>

          {/* Circular / News Card */}
          <div className="bg-card border border-muted rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-center mb-6 border-b border-muted pb-4">
              <h2 className="text-lg font-semibold text-white">Circular / News</h2>
              <Link href="/communication" className="text-sm text-primary hover:text-primary/80 flex items-center transition-colors">
                View All <ChevronRight size={16} />
              </Link>
            </div>
            <div className="space-y-4">
              {relevantNotices.slice(0, 3).map((notice) => (
                <div key={notice.id} className="border-b border-muted last:border-0 pb-4 last:pb-0">
                  <p className="text-xs text-muted-foreground mb-1">{notice.type} {notice.date}</p>
                  <p className="text-sm text-white font-medium hover:text-primary cursor-pointer transition-colors">{notice.title}</p>
                </div>
              ))}
              {relevantNotices.length === 0 && (
                <p className="text-sm text-muted-foreground">No circulars available</p>
              )}
            </div>
          </div>
          
          {/* Quick Links Card */}
          <div className="bg-card border border-muted rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-lg font-semibold text-white mb-6">Quick Links</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Link href="/attendance" className="bg-background border border-muted rounded-lg p-4 text-center hover:bg-muted/50 transition-colors group">
                 <div className="w-10 h-10 mx-auto bg-primary/10 text-primary rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/></svg>
                 </div>
                 <span className="text-xs font-medium text-white">Attendance</span>
              </Link>
              <Link href="/fees" className="bg-background border border-muted rounded-lg p-4 text-center hover:bg-muted/50 transition-colors group">
                 <div className="w-10 h-10 mx-auto bg-primary/10 text-primary rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                 </div>
                 <span className="text-xs font-medium text-white">Fees</span>
              </Link>
              <Link href="/results" className="bg-background border border-muted rounded-lg p-4 text-center hover:bg-muted/50 transition-colors group">
                 <div className="w-10 h-10 mx-auto bg-primary/10 text-primary rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
                 </div>
                 <span className="text-xs font-medium text-white">Results</span>
              </Link>
              <Link href="/timetable" className="bg-background border border-muted rounded-lg p-4 text-center hover:bg-muted/50 transition-colors group">
                 <div className="w-10 h-10 mx-auto bg-primary/10 text-primary rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                 </div>
                 <span className="text-xs font-medium text-white">Time Table</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Side Column */}
        <div className="space-y-6">
          {/* Homework / Assignments */}
          <div className="bg-card border border-muted rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-lg font-semibold text-white mb-4">Homework / Assignments</h2>
            <div className="py-4 text-center border border-dashed border-muted rounded-lg bg-background">
              <p className="text-sm text-muted-foreground">No data available</p>
            </div>
          </div>

          {/* Time Table Widget */}
          <div className="bg-card border border-muted rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-lg font-semibold text-white mb-4">Time Table</h2>
            <div className="py-4 text-center border border-dashed border-muted rounded-lg bg-background">
              <p className="text-sm text-muted-foreground">No data available</p>
            </div>
          </div>

          {/* Achievement Widget */}
          <div className="bg-card border border-muted rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-lg font-semibold text-white mb-4">Achievement</h2>
            <div className="py-4 text-center border border-dashed border-muted rounded-lg bg-background">
              <p className="text-sm text-muted-foreground">No data available</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
