'use client';

import { useState, useEffect } from 'react';
import { useData } from '@/context/DataContext';
import { useAuth } from '@/context/AuthContext';
import { Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import type { Notice } from '@/types';

export default function AdminNoticesPage() {
  const { user } = useAuth();
  const router = useRouter();
  const { notices, addNotice, deleteNotice } = useData();
  const [title, setTitle] = useState('');
  const [type, setType] = useState<'News' | 'Circular' | 'Important'>('News');
  const [audience, setAudience] = useState('All');

  useEffect(() => {
    if (user?.role === 'student') {
      router.push('/');
    }
  }, [user, router]);

  if (user?.role === 'student') return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    addNotice({
      id: Date.now().toString(),
      title,
      type,
      targetAudience: audience,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    });
    
    setTitle('');
    setAudience('All');
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h1 className="text-2xl font-bold text-white mb-6">Manage Notices</h1>

      <div className="bg-card border border-muted rounded-xl p-6 shadow-sm mb-6">
        <h2 className="text-lg font-semibold text-white mb-4">Add New Notice</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex gap-4">
            <div className="flex-1">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Notice title..."
                className="w-full px-4 py-2 bg-background border border-muted rounded-lg focus:outline-none focus:ring-1 focus:ring-primary text-white"
                required
              />
            </div>
            <select 
              value={type} 
              onChange={(e) => setType(e.target.value as Notice['type'])}
              className="px-4 py-2 bg-background border border-muted rounded-lg focus:outline-none focus:ring-1 focus:ring-primary text-white"
            >
              <option value="News">News</option>
              <option value="Circular">Circular</option>
              <option value="Important">Important</option>
            </select>
          </div>
          <div className="flex gap-4 items-center">
            <label className="text-sm text-muted-foreground whitespace-nowrap">Target Audience:</label>
            <select 
              value={audience} 
              onChange={(e) => setAudience(e.target.value)}
              className="px-4 py-2 bg-background border border-muted rounded-lg focus:outline-none focus:ring-1 focus:ring-primary text-white flex-1"
            >
              <option value="All">All (Everyone)</option>
              <option value="All Students">All Students</option>
              <option value="Class 11">Class 11</option>
              <option value="Class 12">Class 12</option>
              <option value="Teachers">Teachers Only</option>
            </select>
            <button type="submit" className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg font-medium transition-colors">
              Publish
            </button>
          </div>
        </form>
      </div>

      <div className="bg-card border border-muted rounded-xl p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-white mb-6 border-b border-muted pb-4">Published Notices</h2>
        <div className="space-y-4">
          {notices.map((notice) => (
            <div key={notice.id} className="flex justify-between items-center border-b border-muted pb-4 last:border-0 last:pb-0">
              <div>
                <div className="flex gap-2 mb-2">
                  <span className="inline-block px-2 py-0.5 bg-muted text-muted-foreground text-xs rounded">{notice.type}</span>
                  <span className="inline-block px-2 py-0.5 bg-primary/20 text-primary text-xs rounded border border-primary/20">Target: {notice.targetAudience || 'All'}</span>
                </div>
                <span className="text-xs text-muted-foreground">{notice.date}</span>
                <p className="text-white font-medium mt-1">{notice.title}</p>
              </div>
              <button 
                onClick={() => deleteNotice(notice.id)}
                className="text-red-500 hover:text-red-400 p-2 hover:bg-red-500/10 rounded transition-colors"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
          {notices.length === 0 && (
            <p className="text-center text-muted-foreground py-8">No notices available.</p>
          )}
        </div>
      </div>
    </div>
  );
}
