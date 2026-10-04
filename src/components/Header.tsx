import React from 'react';
import { Plus, Zap, Activity, ShieldCheck, Calendar, LayoutDashboard, Sparkles } from 'lucide-react';

interface HeaderProps {
  activeTab: 'dashboard' | 'calendar' | 'queue' | 'composer' | 'accounts' | 'setup' | 'logs' | 'architecture' | 'analytics';
  setActiveTab: (tab: 'dashboard' | 'calendar' | 'queue' | 'composer' | 'accounts' | 'setup' | 'logs' | 'architecture' | 'analytics') => void;
  onOpenNewPost: () => void;
  scheduledCount: number;
  onQuickSimulateNext: () => void;
  isSimulating: boolean;
  onClearDemoData: () => void;
  freeKeysReadyCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenNewPost,
  scheduledCount,
  onQuickSimulateNext,
  isSimulating,
  onClearDemoData,
  freeKeysReadyCount,
}) => {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-6 py-3 border-b border-neutral-800 bg-neutral-950/90 backdrop-blur-md">
      {/* Zone 1: Single text element wordmark with friendly branding */}
      <div className="flex items-center gap-3">
        <button 
          onClick={() => setActiveTab('dashboard')} 
          className="text-lg font-bold tracking-tight text-neutral-100 hover:text-emerald-400 transition-colors cursor-pointer flex items-center gap-2"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          <span>OmniPost</span>
        </button>

        <span className="hidden sm:inline-block text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/40">
          Auto-Scheduler Active
        </span>
      </div>

      {/* Zone 2: Clean, user-friendly navigation links */}
      <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`transition-colors py-1 cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'dashboard'
              ? 'text-neutral-100 border-b-2 border-emerald-500 font-semibold'
              : 'text-neutral-400 hover:text-neutral-200'
          }`}
        >
          <LayoutDashboard className="w-3.5 h-3.5" />
          <span>Dashboard</span>
        </button>

        <button
          onClick={() => setActiveTab('calendar')}
          className={`transition-colors py-1 cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'calendar' || activeTab === 'queue'
              ? 'text-neutral-100 border-b-2 border-emerald-500 font-semibold'
              : 'text-neutral-400 hover:text-neutral-200'
          }`}
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Calendar & Queue</span>
          {scheduledCount > 0 && (
            <span className="font-mono text-xs text-indigo-400">({scheduledCount})</span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('setup')}
          className={`transition-colors py-1 cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'setup'
              ? 'text-emerald-400 border-b-2 border-emerald-500 font-semibold'
              : 'text-emerald-400/90 hover:text-emerald-300'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Free Keys Setup</span>
          <span className="font-mono text-[10px] bg-emerald-950 text-emerald-400 px-1.5 py-0.2 rounded border border-emerald-800">
            {freeKeysReadyCount}/4
          </span>
        </button>

        <button
          onClick={() => setActiveTab('logs')}
          className={`transition-colors py-1 cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'logs'
              ? 'text-neutral-100 border-b-2 border-emerald-500 font-semibold'
              : 'text-neutral-400 hover:text-neutral-200'
          }`}
        >
          <Activity className="w-3.5 h-3.5 text-neutral-400" />
          <span>API Delivery Logs</span>
        </button>

        <button
          onClick={() => setActiveTab('architecture')}
          className={`transition-colors py-1 cursor-pointer ${
            activeTab === 'architecture'
              ? 'text-neutral-100 border-b-2 border-emerald-500 font-semibold'
              : 'text-neutral-400 hover:text-neutral-200'
          }`}
        >
          Tech Blueprint
        </button>
      </nav>

      {/* Zone 3: 1-2 primary actions */}
      <div className="flex items-center gap-3">
        {scheduledCount > 0 && (
          <button
            onClick={onQuickSimulateNext}
            disabled={isSimulating}
            title="Immediately trigger scheduled dispatch of the next post"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
          >
            <Zap className={`w-3.5 h-3.5 ${isSimulating ? 'animate-spin' : ''}`} />
            <span>Test Auto-Post</span>
          </button>
        )}

        <button
          onClick={onOpenNewPost}
          className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl transition-all shadow-md shadow-indigo-600/30 cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          <span>Create Post</span>
        </button>
      </div>
    </header>
  );
};
