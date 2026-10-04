import React, { useState } from 'react';
import { SocialPost, SocialAccount, FreeTierCredentials } from '../types/social';
import { PLATFORM_CONFIGS, BEST_TIME_RECOMMENDATIONS } from '../data/mockData';
import { 
  Sparkles, Calendar, Clock, Send, Plus, 
  MessageSquare, CheckCircle2, AlertCircle, ArrowUpRight, Play, 
  ExternalLink, Bot, Power, Zap, RefreshCw
} from 'lucide-react';

interface DashboardViewProps {
  posts: SocialPost[];
  accounts: SocialAccount[];
  credentials: FreeTierCredentials;
  onOpenComposer: () => void;
  onNavigateTab: (tab: any) => void;
  onPublishNow: (post: SocialPost) => void;
  autopilotEnabled?: boolean;
  autopilotTopic?: string;
  onToggleAutopilot?: (enabled: boolean, topic: string) => void;
  onTriggerAutopilotPost?: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  posts,
  accounts,
  credentials,
  onOpenComposer,
  onNavigateTab,
  onPublishNow,
  autopilotEnabled = false,
  autopilotTopic = 'Daily productivity, marketing insights, and team execution',
  onToggleAutopilot,
  onTriggerAutopilotPost,
}) => {
  const [topicInput, setTopicInput] = useState(autopilotTopic);
  const [isGenerating, setIsGenerating] = useState(false);

  const scheduledPosts = posts
    .filter((p) => p.status === 'scheduled')
    .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime());

  const publishedPosts = posts.filter((p) => p.status === 'published');

  // Check connected count
  const hasWhatsApp = Boolean(credentials.whatsAppPhoneNumberId || credentials.whatsAppRecipientPhone);
  const hasMeta = Boolean(credentials.metaAccessToken);
  const hasLinkedIn = Boolean(credentials.linkedInAccessToken);
  const hasTwitter = Boolean(credentials.twitterBearerToken);

  const handleAutopilotTrigger = async () => {
    if (onTriggerAutopilotPost) {
      setIsGenerating(true);
      await onTriggerAutopilotPost();
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Friendly Welcome & Quick Post Launcher Card */}
      <div className="bg-gradient-to-r from-neutral-900 via-neutral-900 to-indigo-950/40 border border-neutral-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>OmniPost Multi-Channel Publisher Active</span>
            </div>
            <h2 className="text-xl font-bold text-neutral-100">
              Welcome to your Social Publishing Hub
            </h2>
            <p className="text-xs text-neutral-400 max-w-xl">
              Write your post once, tailor captions for WhatsApp, Instagram, X & LinkedIn, and let the engine auto-dispatch at the exact second.
            </p>
          </div>

          <button
            onClick={onOpenComposer}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold transition-all shadow-lg shadow-indigo-600/30 cursor-pointer flex items-center gap-2 self-start md:self-auto shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Post / Message</span>
          </button>
        </div>

        {/* Quick Channels Status Bar */}
        <div className="pt-3 border-t border-neutral-800/80 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-neutral-500 text-[11px] font-medium mr-1">Channels:</span>

          <button
            onClick={() => onNavigateTab('setup')}
            className={`px-2.5 py-1 rounded-lg border text-[11px] font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
              hasWhatsApp
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700'
            }`}
          >
            <MessageSquare className="w-3 h-3 text-emerald-400" />
            <span>WhatsApp</span>
            <span className="text-[9px] opacity-70">({hasWhatsApp ? 'Ready' : 'Click to Set Up'})</span>
          </button>

          <button
            onClick={() => onNavigateTab('setup')}
            className={`px-2.5 py-1 rounded-lg border text-[11px] font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
              hasMeta
                ? 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700'
            }`}
          >
            <span>Instagram & FB</span>
            <span className="text-[9px] opacity-70">({hasMeta ? 'Ready' : 'Setup'})</span>
          </button>

          <button
            onClick={() => onNavigateTab('setup')}
            className={`px-2.5 py-1 rounded-lg border text-[11px] font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
              hasLinkedIn
                ? 'bg-sky-500/10 border-sky-500/30 text-sky-400'
                : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700'
            }`}
          >
            <span>LinkedIn</span>
            <span className="text-[9px] opacity-70">({hasLinkedIn ? 'Ready' : 'Setup'})</span>
          </button>

          <button
            onClick={() => onNavigateTab('setup')}
            className={`px-2.5 py-1 rounded-lg border text-[11px] font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
              hasTwitter
                ? 'bg-neutral-500/10 border-neutral-500/30 text-neutral-200'
                : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700'
            }`}
          >
            <span>X (Twitter)</span>
            <span className="text-[9px] opacity-70">({hasTwitter ? 'Ready' : 'Setup'})</span>
          </button>
        </div>
      </div>

      {/* Autonomous Auto-Pilot Hero Box (Answers "can it just post things on its own") */}
      <div className="bg-gradient-to-r from-emerald-950/30 via-neutral-900 to-neutral-900 border border-emerald-500/30 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-neutral-100">
                Autonomous Auto-Pilot Mode
              </h3>
              <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold uppercase ${
                autopilotEnabled ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-neutral-800 text-neutral-400'
              }`}>
                {autopilotEnabled ? '● Auto-Pilot Active' : '○ Standby'}
              </span>
            </div>
            <p className="text-xs text-neutral-400 max-w-2xl leading-relaxed">
              <strong>Yes!</strong> Once you enter your free credentials in the Setup tab, OmniPost can generate, adapt, and publish posts to WhatsApp, LinkedIn, Instagram, and X completely on its own without you touching anything.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto shrink-0">
            <button
              onClick={() => onToggleAutopilot && onToggleAutopilot(!autopilotEnabled, topicInput)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                autopilotEnabled
                  ? 'bg-rose-600/20 text-rose-300 border border-rose-500/40 hover:bg-rose-600/30'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-600/30'
              }`}
            >
              <Power className="w-3.5 h-3.5" />
              <span>{autopilotEnabled ? 'Turn Off Auto-Pilot' : 'Enable 24/7 Auto-Pilot'}</span>
            </button>

            <button
              onClick={handleAutopilotTrigger}
              disabled={isGenerating}
              className="px-3.5 py-2 bg-neutral-800 hover:bg-neutral-700 disabled:opacity-50 text-neutral-200 rounded-xl text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5"
              title="Generate and queue a new post right now"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin text-emerald-400' : ''}`} />
              <span>Generate 1 Post Now</span>
            </button>
          </div>
        </div>

        {/* Auto-Pilot Topic Input */}
        <div className="pt-3 border-t border-neutral-800 flex flex-col sm:flex-row gap-3 items-center">
          <div className="w-full flex-1">
            <label className="block text-[11px] text-neutral-400 font-medium mb-1">
              Your Business Niche / Content Theme (The AI uses this to craft relevant posts)
            </label>
            <input
              type="text"
              value={topicInput}
              onChange={(e) => {
                setTopicInput(e.target.value);
                if (autopilotEnabled && onToggleAutopilot) {
                  onToggleAutopilot(true, e.target.value);
                }
              }}
              placeholder="e.g. Daily productivity tips, software architecture, SaaS growth tactics"
              className="w-full px-3.5 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>

          <div className="text-[11px] text-neutral-400 bg-neutral-950 p-2.5 rounded-xl border border-neutral-800 shrink-0">
            <p className="font-semibold text-neutral-200">Posting Frequency</p>
            <p className="text-emerald-400">1 Post Daily at Peak Window</p>
          </div>
        </div>
      </div>

      {/* Main Grid: Scheduled Queue & Best Times */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Scheduled Queue Pipeline */}
        <div className="lg:col-span-8 bg-neutral-900 border border-neutral-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
            <div>
              <h3 className="text-sm font-semibold text-neutral-100 flex items-center gap-2">
                <Clock className="w-4 h-4 text-indigo-400" />
                <span>Upcoming Automated Queue ({scheduledPosts.length})</span>
              </h3>
              <p className="text-xs text-neutral-400 mt-0.5">
                Posts and WhatsApp messages waiting to be dispatched.
              </p>
            </div>

            <button
              onClick={() => onNavigateTab('calendar')}
              className="text-xs text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer font-medium"
            >
              <span>View Calendar</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {scheduledPosts.length === 0 ? (
            <div className="p-8 text-center bg-neutral-950/60 rounded-xl border border-neutral-800/80 space-y-3">
              <Clock className="w-8 h-8 text-neutral-600 mx-auto" />
              <div className="space-y-1">
                <h4 className="text-xs font-semibold text-neutral-200">No scheduled posts right now</h4>
                <p className="text-xs text-neutral-500 max-w-sm mx-auto">
                  Click "Create New Post" or click "Generate 1 Post Now" above to let the system generate and queue your next message automatically.
                </p>
              </div>
              <button
                onClick={onOpenComposer}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Schedule A Post</span>
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {scheduledPosts.slice(0, 4).map((post) => {
                const dateObj = new Date(post.scheduledAt);
                const timeStr = dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                const dateStr = dateObj.toLocaleDateString([], { month: 'short', day: 'numeric', weekday: 'short' });

                return (
                  <div
                    key={post.id}
                    className="p-3.5 bg-neutral-950 rounded-xl border border-neutral-800 hover:border-neutral-700 transition-colors flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-800 overflow-hidden shrink-0 flex items-center justify-center">
                        {post.mediaUrls.length > 0 ? (
                          <img src={post.mediaUrls[0]} alt="Post thumbnail" className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-[10px] font-mono text-neutral-500">TEXT</span>
                        )}
                      </div>

                      <div className="min-w-0">
                        <h4 className="text-xs font-semibold text-neutral-200 truncate">{post.title}</h4>
                        <div className="flex items-center gap-2 pt-0.5 text-[11px] text-neutral-400">
                          <span className="font-mono text-indigo-400 font-medium">{dateStr} at {timeStr}</span>
                          <span>·</span>
                          <div className="flex items-center gap-1">
                            {post.targetPlatforms.map((p) => (
                              <span key={p} className="capitalize text-neutral-400">{p}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => onPublishNow(post)}
                      className="px-2.5 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 rounded-lg text-xs font-medium transition-colors cursor-pointer flex items-center gap-1 shrink-0"
                      title="Dispatch immediately"
                    >
                      <Play className="w-3 h-3 text-amber-400 fill-amber-400" />
                      <span>Post Now</span>
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column: Best Times & Quick Guide */}
        <div className="lg:col-span-4 space-y-4">
          {/* Best Times Box */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 shadow-xl space-y-3">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Peak Posting Windows</span>
              </h3>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="p-2.5 bg-neutral-950 rounded-xl border border-neutral-800/80">
                <div className="flex items-center justify-between font-semibold text-neutral-200">
                  <span className="text-emerald-400">WhatsApp</span>
                  <span className="font-mono text-[11px]">10:00 AM & 02:30 PM</span>
                </div>
                <p className="text-[10px] text-neutral-500 mt-0.5">High 98% open rate during work breaks.</p>
              </div>

              <div className="p-2.5 bg-neutral-950 rounded-xl border border-neutral-800/80">
                <div className="flex items-center justify-between font-semibold text-neutral-200">
                  <span className="text-sky-400">LinkedIn</span>
                  <span className="font-mono text-[11px]">Tue & Thu 08:30 AM</span>
                </div>
                <p className="text-[10px] text-neutral-500 mt-0.5">Decision makers check feeds before morning standups.</p>
              </div>

              <div className="p-2.5 bg-neutral-950 rounded-xl border border-neutral-800/80">
                <div className="flex items-center justify-between font-semibold text-neutral-200">
                  <span className="text-rose-400">Instagram</span>
                  <span className="font-mono text-[11px]">06:30 PM - 08:45 PM</span>
                </div>
                <p className="text-[10px] text-neutral-500 mt-0.5">Visual browsing peaks during evening relaxation.</p>
              </div>
            </div>
          </div>

          {/* Quick Free Setup Link */}
          <div className="bg-gradient-to-br from-neutral-900 to-emerald-950/30 border border-emerald-500/20 rounded-2xl p-4 shadow-xl space-y-2 text-xs">
            <h4 className="font-bold text-neutral-100 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Step-by-Step Free Setup</span>
            </h4>
            <p className="text-neutral-400 text-[11px] leading-relaxed">
              Connect your free WhatsApp Cloud API (1,000 free monthly messages) and free Meta Graph API tokens in under 3 minutes.
            </p>
            <button
              onClick={() => onNavigateTab('setup')}
              className="text-emerald-400 hover:underline font-semibold flex items-center gap-1 pt-1 cursor-pointer"
            >
              <span>Open Step-by-Step Guide</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
