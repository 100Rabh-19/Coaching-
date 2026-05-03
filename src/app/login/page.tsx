'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useData } from '@/context/DataContext';
import { User, GraduationCap, Users, ArrowLeft, Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState<'student' | 'admin' | 'semi_admin' | null>(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  
  const { login, user, isLoading } = useAuth();
  const { settings } = useData();
  const router = useRouter();

  useEffect(() => {
    if (user && !isLoading) {
      if (user.role === 'student') router.push('/');
      else router.push('/admin');
    }
  }, [user, isLoading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoggingIn(true);

    const roleMap: Record<'student' | 'admin' | 'semi_admin', 'student' | 'super_admin' | 'semi_admin'> = {
      student: 'student',
      admin: 'super_admin',
      semi_admin: 'semi_admin',
    };

    try {
      const success = await login(username, password, selectedRole ? roleMap[selectedRole] : undefined);
      if (!success) {
        setError('Invalid username, password, or role');
      }
      // If success, the useEffect above will trigger navigation
    } catch {
      setError('An error occurred during login');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleBack = () => {
    setSelectedRole(null);
    setUsername('');
    setPassword('');
    setError('');
  };

  if (isLoading || user) {
    return <div className="min-h-screen flex items-center justify-center bg-background"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div></div>;
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <div className="w-full max-w-md bg-card border border-muted rounded-2xl shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-300">
        <div className="p-8">
          <div className="flex items-center justify-center mb-8">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-xl font-bold text-white mr-3 shadow-lg shadow-primary/20">
              SS
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">{settings.coachingName}</h1>
              <p className="text-sm text-muted-foreground text-center">Portal Login</p>
            </div>
          </div>

          {!selectedRole ? (
            <div className="space-y-4 animate-in slide-in-from-left-4">
              <h2 className="text-center text-lg font-semibold text-white mb-6">Select your role to continue</h2>
              
              <button 
                onClick={() => setSelectedRole('student')}
                className="w-full flex items-center p-4 bg-background border border-muted rounded-xl hover:border-primary hover:bg-primary/5 transition-all group"
              >
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                  <User size={24} />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-white">Student</h3>
                  <p className="text-sm text-muted-foreground">Access your dashboard and results</p>
                </div>
              </button>

              <button 
                onClick={() => setSelectedRole('admin')}
                className="w-full flex items-center p-4 bg-background border border-muted rounded-xl hover:border-primary hover:bg-primary/5 transition-all group"
              >
                <div className="w-12 h-12 bg-emerald-500/10 text-emerald-500 rounded-lg flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                  <GraduationCap size={24} />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-white">Admin</h3>
                  <p className="text-sm text-muted-foreground">Manage classes, students, and settings</p>
                </div>
              </button>

              <button 
                onClick={() => setSelectedRole('semi_admin')}
                className="w-full flex items-center p-4 bg-background border border-muted rounded-xl hover:border-primary hover:bg-primary/5 transition-all group"
              >
                <div className="w-12 h-12 bg-purple-500/10 text-purple-500 rounded-lg flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                  <Users size={24} />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-white">Semi Admin</h3>
                  <p className="text-sm text-muted-foreground">Access limited portal management</p>
                </div>
              </button>
            </div>
          ) : (
            <div className="animate-in slide-in-from-right-4">
              <button 
                onClick={handleBack}
                className="flex items-center text-sm text-muted-foreground hover:text-white mb-6 transition-colors"
              >
                <ArrowLeft size={16} className="mr-1" /> Back to roles
              </button>

              <h2 className="text-xl font-bold text-white mb-6 capitalize">{selectedRole.replace('_', ' ')} Login</h2>

              {error && (
                <div className="bg-red-500/10 border border-red-500/50 text-red-500 text-sm px-4 py-3 rounded-lg mb-6">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Username</label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full px-4 py-3 bg-background border border-muted rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    placeholder="Enter your username"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-4 py-3 bg-background border border-muted rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      placeholder="Enter your password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute inset-y-0 right-3 flex items-center text-muted-foreground hover:text-white transition-colors"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoggingIn}
                  className="w-full bg-primary hover:bg-primary/90 text-white font-medium py-3 px-4 rounded-xl transition-all shadow-lg shadow-primary/20 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isLoggingIn ? 'Logging in...' : 'Sign In'}
                </button>
              </form>
              
              <div className="mt-8 text-center text-sm text-muted-foreground">
                <p>Demo accounts for {selectedRole.replace('_', ' ')}:</p>
                {selectedRole === 'student' && <p>1001 / 1001</p>}
                {selectedRole === 'admin' && <p>admin / admin123</p>}
                {selectedRole === 'semi_admin' && <p>semiadmin / semi123</p>}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
