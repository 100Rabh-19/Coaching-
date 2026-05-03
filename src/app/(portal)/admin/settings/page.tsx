'use client';

import { useData } from '@/context/DataContext';

export default function AdminSettingsPage() {
  const { settings } = useData();

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h1 className="text-2xl font-bold text-white mb-6">Settings</h1>
      <div className="bg-card border border-muted rounded-xl p-6 shadow-sm">
        <div className="flex items-center justify-center h-64 border border-dashed border-muted rounded-lg bg-background text-muted-foreground">
           <p>Current Coaching Name: {settings.coachingName}</p>
        </div>
      </div>
    </div>
  );
}
