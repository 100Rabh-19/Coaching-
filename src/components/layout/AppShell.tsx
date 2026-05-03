'use client';

import { useState, useEffect, useSyncExternalStore } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter, usePathname } from 'next/navigation';
import { useData } from '@/context/DataContext';
import Link from 'next/link';
import {
  LayoutDashboard,
  UserCircle,
  CalendarCheck,
  MessageSquare,
  Clock,
  IndianRupee,
  GraduationCap,
  Image as ImageIcon,
  Menu,
  X,
  LogOut,
  Users,
  Settings as SettingsIcon,
  Bell,
  BookOpen,
  MessageCircle
} from 'lucide-react';

interface AppShellProps {
  children: React.ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  const { user, logout, isLoading } = useAuth();
  const { settings } = useData();
  const router = useRouter();
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isMounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login');
    }
  }, [user, isLoading, router]);

  // Route protection
  useEffect(() => {
    if (user && !isLoading) {
      if (user.role === 'student' && pathname.startsWith('/admin')) {
        router.push('/');
      } else if (user.role === 'semi_admin' && (
        pathname.startsWith('/admin/teachers') ||
        pathname.startsWith('/admin/semi-admins') ||
        pathname.startsWith('/admin/settings') ||
        pathname.startsWith('/admin/fees') ||
        pathname.startsWith('/admin/notes') ||
        pathname.startsWith('/admin/popup')
      )) {
        router.push('/admin');
      } else if ((user.role === 'semi_admin' || user.role === 'super_admin') && (pathname === '/' || pathname.startsWith('/profile'))) {
        router.push('/admin');
      }
    }
  }, [user, isLoading, pathname, router]);

  if (isLoading || !user || !isMounted) {
    return <div className="min-h-screen flex items-center justify-center bg-background"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div></div>;
  }

  // Navigation Items per Role
  const getNavItems = () => {
    if (user.role === 'student') {
      return [
        { name: 'Dashboard', href: '/', icon: LayoutDashboard },
        { name: 'My Profile', href: '/profile', icon: UserCircle },
        { name: 'Attendance', href: '/attendance', icon: CalendarCheck },
        { name: 'Communication', href: '/communication', icon: MessageSquare },
        { name: 'Time Table', href: '/timetable', icon: Clock },
        { name: 'Fees', href: '/fees', icon: IndianRupee },
        { name: 'Results', href: '/results', icon: GraduationCap },
        { name: 'Gallery', href: '/gallery', icon: ImageIcon },
      ];
    } else if (user.role === 'semi_admin') {
      // Semi Admin Navigation
      return [
        { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
        { name: 'Students', href: '/admin/students', icon: Users },
        { name: 'Notices', href: '/admin/notices', icon: Bell },
      ];
    } else {
      // Super Admin Navigation
      return [
        { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
        { name: 'Students', href: '/admin/students', icon: Users },
        { name: 'Student Fees', href: '/admin/fees', icon: IndianRupee },
        { name: 'Notes & Remarks', href: '/admin/notes', icon: BookOpen },
        { name: 'Notices', href: '/admin/notices', icon: Bell },
        { name: 'Teachers', href: '/admin/teachers', icon: GraduationCap },
        { name: 'Exam Popup', href: '/admin/popup', icon: MessageCircle },
        { name: 'Semi Admins', href: '/admin/semi-admins', icon: UserCircle },
        { name: 'Settings', href: '/admin/settings', icon: SettingsIcon },
      ];
    }
  };

  const navItems = getNavItems();

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 lg:hidden backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-sidebar border-r border-muted transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 flex flex-col ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between h-16 px-6 border-b border-muted">
          <div className="flex items-center space-x-3 text-white font-bold text-xl">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-sm shadow-lg shadow-primary/20">
              SS
            </div>
            <span>{settings.coachingName}</span>
          </div>
          <button 
            className="lg:hidden text-muted-foreground hover:text-white"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1 px-3">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== '/' && item.href !== '/admin' && item.href !== '/teacher' && pathname.startsWith(item.href));
              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={`flex items-center px-3 py-2.5 rounded-lg text-sm transition-colors ${
                      isActive 
                        ? 'bg-primary/20 text-white font-medium shadow-sm' 
                        : 'text-muted-foreground hover:bg-muted hover:text-white'
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {/* Only show icon on mobile or if requested, the screenshots show no icons on desktop sidebar but let's keep them hidden or subtle */}
                    {/* The screenshot shows just text in the sidebar. Let's hide icons to match screenshot perfectly */}
                    <span className="block truncate">{item.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        
        <div className="p-4 border-t border-muted">
           <button 
             onClick={logout}
             className="flex items-center space-x-2 text-muted-foreground hover:text-red-400 w-full px-3 py-2 text-sm transition-colors"
           >
             <LogOut size={16} />
             <span>Logout</span>
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-sidebar border-b border-muted flex items-center justify-between px-4 lg:px-8 z-10 shrink-0">
          <div className="flex items-center">
            <button
              className="lg:hidden text-muted-foreground hover:text-white mr-4"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu size={24} />
            </button>
            
            {/* Show title on mobile header */}
            <div className="lg:hidden flex items-center space-x-2 text-white font-bold text-lg">
              <div className="w-6 h-6 bg-primary rounded flex items-center justify-center text-xs">SS</div>
              <span>{settings.coachingName}</span>
            </div>
          </div>

          <div className="flex items-center space-x-4 ml-auto">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-white">{user.name}</p>
              <p className="text-xs text-muted-foreground capitalize">{user.role.replace('_', ' ')}</p>
            </div>
            <div className="w-9 h-9 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center text-primary font-bold">
              {user.name.charAt(0)}
            </div>
          </div>
        </header>

        {/* Main scrollable area */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8 relative">
          <div className="max-w-7xl mx-auto pb-12">
            {children}
          </div>
        </main>
        
        {/* Fixed Footer */}
        <footer className="h-10 border-t border-muted bg-sidebar flex items-center justify-center text-xs text-muted-foreground shrink-0 w-full z-10">
          Powered by techmcu
        </footer>
      </div>
    </div>
  );
}
