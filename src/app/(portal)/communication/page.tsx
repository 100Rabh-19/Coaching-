'use client';

import { useState } from 'react';
import { useData } from '@/context/DataContext';
import { useAuth } from '@/context/AuthContext';
import { Search } from 'lucide-react';

export default function CommunicationPage() {
  const { user } = useAuth();
  const { notices } = useData();
  const [activeTab, setActiveTab] = useState('circular');
  const [searchQuery, setSearchQuery] = useState('');

  const tabs = [
    { id: 'circular', label: 'Circular / News' },
    { id: 'mailbox', label: 'Mail Box' },
    { id: 'sms', label: 'SMS History' },
    { id: 'feedback', label: 'Feedback' },
    { id: 'discussion', label: 'Discussion Board' },
    { id: 'achievement', label: 'Achievement' },
    { id: 'ptm', label: 'PTM' },
    { id: 'remarks', label: 'Remarks' },
    { id: 'reports', label: 'Other Reports' },
  ];

  const studentClassNumber = user?.classSection?.split('-')[0] || '';
  const studentClassTarget = `Class ${studentClassNumber}`;

  const relevantNotices = notices.filter(n => {
    if (!n.targetAudience || n.targetAudience === 'All' || n.targetAudience === 'All Students') return true;
    if (n.targetAudience === studentClassTarget) return true;
    return false;
  });

  const filteredNotices = relevantNotices.filter(n => n.title.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h1 className="text-2xl font-bold text-white mb-6">Communication</h1>

      {/* Search Bar */}
      <div className="relative w-full max-w-md">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-muted-foreground" />
        </div>
        <input
          type="text"
          className="block w-full pl-10 pr-3 py-2 border border-muted rounded-lg leading-5 bg-card text-white placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary sm:text-sm"
          placeholder="Search..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-primary text-white shadow-md'
                : 'bg-muted/50 text-muted-foreground hover:bg-muted hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-card border border-muted rounded-xl p-6 shadow-sm min-h-[400px]">
        {activeTab === 'circular' && (
          <div>
            <h2 className="text-lg font-bold text-white mb-6">Notice Board / Circular / News</h2>
            
            <div className="space-y-6">
              {filteredNotices.map((notice) => (
                <div key={notice.id} className="border-b border-muted pb-4 last:border-0">
                  <p className="text-sm text-muted-foreground mb-1">{notice.type} {notice.date}</p>
                  <p className="text-base text-white font-medium cursor-pointer hover:text-primary transition-colors">{notice.title}</p>
                </div>
              ))}
              
              {filteredNotices.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  <p>No circulars or news found.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab !== 'circular' && (
          <div className="flex items-center justify-center h-[300px] text-muted-foreground border border-dashed border-muted rounded-lg bg-background">
            <p>No data available for {tabs.find(t => t.id === activeTab)?.label}</p>
          </div>
        )}
      </div>
    </div>
  );
}
