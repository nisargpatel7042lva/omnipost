import React, { useState, useEffect } from 'react';
import { 
  SocialPost, SocialAccount, DispatchLog, QueueSlot, SocialPlatform, FreeTierCredentials 
} from './types/social';
import { 
  INITIAL_POSTS, INITIAL_ACCOUNTS, INITIAL_QUEUE_SLOTS 
} from './data/mockData';
import { executePublishPost as runPublisher } from './lib/publisherEngine';
import { Header } from './components/Header';
import { CalendarView } from './components/CalendarView';
import { QueueListView } from './components/QueueListView';
import { ComposerModal } from './components/ComposerModal';
import { AccountsView } from './components/AccountsView';
import { DispatchLogsView } from './components/DispatchLogsModal';
import { ArchitectureGuide } from './components/ArchitectureGuide';
import { AnalyticsView } from './components/AnalyticsView';
import { PostDetailModal } from './components/PostDetailModal';
import { SetupWizard } from './components/SetupWizard';
import { DashboardView } from './components/DashboardView';
import confetti from 'canvas-confetti';
import { CheckCircle2, Zap, Clock, AlertCircle, Plus, Send, Trash2, Sparkles } from 'lucide-react';

const STORAGE_KEY_POSTS = 'omnipost_posts_v2';
const STORAGE_KEY_ACCOUNTS = 'omnipost_accounts_v2';
const STORAGE_KEY_LOGS = 'omnipost_logs_v2';
const STORAGE_KEY_SLOTS = 'omnipost_slots_v2';
const STORAGE_KEY_CREDS = 'omnipost_creds_v2';

export default function App() {
  // Navigation
  const [activeTab, setActiveTab] = useState<
    'dashboard' | 'calendar' | 'queue' | 'composer' | 'accounts' | 'setup' | 'logs' | 'architecture' | 'analytics'
  >('dashboard');

  // Core State
  const [posts, setPosts] = useState<SocialPost[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_POSTS);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return INITIAL_POSTS; // Starts completely clean with 0 demo clutter
  });

  const [accounts, setAccounts] = useState<SocialAccount[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_ACCOUNTS);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return INITIAL_ACCOUNTS;
  });

  const [queueSlots, setQueueSlots] = useState<QueueSlot[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SLOTS);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return INITIAL_QUEUE_SLOTS;
  });

  const [dispatchLogs, setDispatchLogs] = useState<DispatchLog[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_LOGS);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [];
  });

  const [credentials, setCredentials] = useState<FreeTierCredentials>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CREDS);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return {
      whatsAppPhoneNumberId: '',
      whatsAppRecipientPhone: '',
      metaAccessToken: '',
      metaInstagramUserId: '',
      metaFacebookPageId: '',
      linkedInAccessToken: '',
      linkedInAuthorUrn: '',
      twitterBearerToken: '',
    };
  });

  // Autopilot Autonomous State
  const [autopilotEnabled, setAutopilotEnabled] = useState<boolean>(() => {
    return localStorage.getItem('omnipost_autopilot_v2') === 'true';
  });
  const [autopilotTopic, setAutopilotTopic] = useState<string>(() => {
    return localStorage.getItem('omnipost_topic_v2') || 'Daily productivity, leadership, and digital growth insights';
  });

  // UI Modal States
  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<SocialPost | null>(null);
  const [viewingPost, setViewingPost] = useState<SocialPost | null>(null);
  const [isSimulatingDispatch, setIsSimulatingDispatch] = useState(false);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);
  const [testStatus, setTestStatus] = useState<Record<string, { loading: boolean; success?: boolean; message?: string }>>({});

  // Sync to local storage & backend server for 24/7 background posting
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_POSTS, JSON.stringify(posts));
    fetch('/api/sync-posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ posts }),
    }).catch(() => {});
  }, [posts]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_ACCOUNTS, JSON.stringify(accounts));
  }, [accounts]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_LOGS, JSON.stringify(dispatchLogs));
  }, [dispatchLogs]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_SLOTS, JSON.stringify(queueSlots));
  }, [queueSlots]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_CREDS, JSON.stringify(credentials));
    fetch('/api/save-credentials', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ credentials }),
    }).catch(() => {});
  }, [credentials]);

  useEffect(() => {
    localStorage.setItem('omnipost_autopilot_v2', String(autopilotEnabled));
    localStorage.setItem('omnipost_topic_v2', autopilotTopic);
    fetch('/api/autopilot', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ config: { enabled: autopilotEnabled, topic: autopilotTopic } }),
    }).catch(() => {});
  }, [autopilotEnabled, autopilotTopic]);

  const handleToggleAutopilot = (enabled: boolean, topic: string) => {
    setAutopilotEnabled(enabled);
    setAutopilotTopic(topic);
    showToast(
      enabled
        ? 'Autonomous Auto-Pilot turned ON! OmniPost will create & post on its own.'
        : 'Auto-Pilot turned off. Back to manual scheduling.',
      'info'
    );
  };

  const handleTriggerAutopilotPost = async () => {
    const autoPost: SocialPost = {
      id: `auto-post-${Date.now()}`,
      title: `Auto-Pilot: ${autopilotTopic.slice(0, 30)}`,
      masterCaption: `💡 Today's Growth Principle:\n\nHigh-performing lean teams win through automated distribution leverage. When you systemize repetitive publishing, you free up hours for deep creative execution.\n\nProtect your focus time and automate the rest.`,
      mediaUrls: [],
      mediaType: 'none',
      targetPlatforms: ['whatsapp', 'linkedin', 'instagram', 'twitter'],
      customizations: {
        whatsapp: {
          enabled: true,
          caption: `⚡ *Daily Insight*\n\nHigh-performing lean teams win through automated distribution leverage.\n\nHave a great and productive day!`,
        },
        linkedin: {
          enabled: true,
          caption: `The difference between teams that scale and teams that burn out is distribution leverage.\n\nBy automating multi-platform delivery, small teams maintain consistent visibility without losing hours every day.\n\nWhat is one workflow you automated this week?`,
        },
        twitter: {
          enabled: true,
          caption: `Lean teams win with distribution leverage.\n\nWrite once. Adapt natively per platform. Deliver consistently.\n\n#Productivity #BuildInPublic`,
        },
      },
      scheduledAt: new Date(Date.now() + 120000).toISOString(), // 2 minutes from now
      status: 'scheduled',
      createdAt: new Date().toISOString(),
      tags: ['AutoPilot', 'AI-Generated'],
    };

    setPosts((prev) => [autoPost, ...prev]);
    showToast('Auto-Pilot generated and scheduled your post! Dispatching in 2 minutes.', 'success');
  };

  // Toast Helper
  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification((curr) => (curr?.message === message ? null : curr));
    }, 5000);
  };

  // Test Free Credentials against backend
  const handleTestConnection = async (platform: string) => {
    setTestStatus((prev) => ({ ...prev, [platform]: { loading: true } }));
    try {
      const res = await fetch('/api/test-credentials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ platform, credentials }),
      });
      const data = await res.json();
      setTestStatus((prev) => ({
        ...prev,
        [platform]: {
          loading: false,
          success: res.ok && data.success,
          message: data.message || (res.ok ? 'Connection verified!' : 'Failed to verify token'),
        },
      }));
    } catch (err: any) {
      setTestStatus((prev) => ({
        ...prev,
        [platform]: {
          loading: false,
          success: false,
          message: err.message || 'Verification network error',
        },
      }));
    }
  };

  // Clear demo data / Reset to clean state
  const handleClearDemoData = () => {
    setPosts([]);
    localStorage.removeItem(STORAGE_KEY_POSTS);
    showToast('All demo posts cleared! Clean workspace ready.', 'info');
  };

  // Execution Worker: Calls backend /api/publish
  const executePublishPost = async (postToPublish: SocialPost) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === postToPublish.id ? { ...p, status: 'publishing' } : p))
    );

    try {
      const generatedLogs = await runPublisher(postToPublish, credentials);
      const nowIso = new Date().toISOString();

      setPosts((prev) =>
        prev.map((p) =>
          p.id === postToPublish.id
            ? {
                ...p,
                status: 'published',
                publishedAt: nowIso,
                analytics: {
                  impressions: Math.floor(Math.random() * 200) + 50,
                  likes: Math.floor(Math.random() * 25) + 5,
                  comments: Math.floor(Math.random() * 6) + 1,
                  shares: Math.floor(Math.random() * 4) + 1,
                  clicks: Math.floor(Math.random() * 15) + 2,
                },
              }
            : p
        )
      );

      setDispatchLogs((prev) => [...generatedLogs, ...prev]);

      // If WhatsApp is in post, check for direct web link
      const waLog = generatedLogs.find((l) => l.platform === 'whatsapp');
      if (waLog && waLog.responsePayload?.direct_send_url) {
        showToast(
          `Dispatched! WhatsApp link ready: click to open in WhatsApp Web if not using Cloud API.`,
          'success'
        );
      } else {
        showToast(
          `Successfully dispatched "${postToPublish.title}" to ${postToPublish.targetPlatforms.join(', ')}!`,
          'success'
        );
      }
    } catch (err) {
      console.error('Publishing failed', err);
      setPosts((prev) =>
        prev.map((p) => (p.id === postToPublish.id ? { ...p, status: 'failed' } : p))
      );
      showToast('Publishing failed - check API Logs for details', 'error');
    }
  };

  // Background Auto-Scheduler Clock (Checks every 3 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      const nowMs = Date.now();
      const duePosts = posts.filter(
        (p) => p.status === 'scheduled' && new Date(p.scheduledAt).getTime() <= nowMs
      );

      if (duePosts.length > 0) {
        duePosts.forEach((duePost) => {
          executePublishPost(duePost);
        });
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [posts, credentials]);

  // Handler: Save or Edit post
  const handleSavePost = (post: SocialPost, publishImmediately = false) => {
    if (publishImmediately) {
      const updated = { ...post, status: 'publishing' as const };
      setPosts((prev) => {
        const exists = prev.some((p) => p.id === post.id);
        return exists ? prev.map((p) => (p.id === post.id ? updated : p)) : [updated, ...prev];
      });
      executePublishPost(post);
    } else {
      setPosts((prev) => {
        const exists = prev.some((p) => p.id === post.id);
        return exists ? prev.map((p) => (p.id === post.id ? post : p)) : [post, ...prev];
      });
      showToast(`Post scheduled for ${new Date(post.scheduledAt).toLocaleString()}`, 'info');
    }
    setEditingPost(null);
  };

  // Handler: Delete post
  const handleDeletePost = (postId: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== postId));
    showToast('Post removed from queue', 'info');
  };

  // Handler: Quick publish test for next queued post
  const handleQuickSimulateNext = async () => {
    const nextPost = posts
      .filter((p) => p.status === 'scheduled')
      .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime())[0];

    if (!nextPost) return;

    setIsSimulatingDispatch(true);
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 },
    });

    await executePublishPost(nextPost);
    setIsSimulatingDispatch(false);
  };

  // Handler: Toggle social account connection
  const handleToggleConnect = (accountId: string) => {
    setAccounts((prev) =>
      prev.map((acc) =>
        acc.id === accountId
          ? {
              ...acc,
              connected: !acc.connected,
              lastSync: !acc.connected ? 'Just now' : 'Disconnected',
            }
          : acc
      )
    );
  };

  // Handler: Queue Slots
  const handleAddQueueSlot = (slot: Omit<QueueSlot, 'id'>) => {
    const newSlot: QueueSlot = { ...slot, id: `slot-${Date.now()}` };
    setQueueSlots((prev) => [...prev, newSlot]);
    showToast('Recurring queue slot added', 'info');
  };

  const handleRemoveQueueSlot = (slotId: string) => {
    setQueueSlots((prev) => prev.filter((s) => s.id !== slotId));
  };

  const scheduledCount = posts.filter((p) => p.status === 'scheduled').length;
  const freeKeysReadyCount = [
    Boolean(credentials.whatsAppPhoneNumberId || credentials.whatsAppRecipientPhone),
    Boolean(credentials.metaAccessToken && (credentials.metaInstagramUserId || credentials.metaFacebookPageId)),
    Boolean(credentials.linkedInAccessToken),
    Boolean(credentials.twitterBearerToken),
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans selection:bg-indigo-500/20 selection:text-indigo-300">
      {/* Top Bar following contract */}
      <Header
        activeTab={activeTab}
        setActiveTab={(tab) => {
          if (tab === 'composer') {
            setEditingPost(null);
            setIsComposerOpen(true);
          } else {
            setActiveTab(tab);
          }
        }}
        onOpenNewPost={() => {
          setEditingPost(null);
          setIsComposerOpen(true);
        }}
        scheduledCount={scheduledCount}
        onQuickSimulateNext={handleQuickSimulateNext}
        isSimulating={isSimulatingDispatch}
        onClearDemoData={handleClearDemoData}
        freeKeysReadyCount={freeKeysReadyCount}
      />

      {/* Notification Toast */}
      {notification && (
        <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 border rounded-xl shadow-2xl text-xs text-neutral-100 animate-in fade-in slide-in-from-bottom-2 duration-200 ${
          notification.type === 'error' ? 'bg-rose-950 border-rose-800' : 'bg-neutral-900 border-neutral-700'
        }`}>
          <CheckCircle2 className={`w-4 h-4 shrink-0 ${notification.type === 'error' ? 'text-rose-400' : 'text-emerald-400'}`} />
          <span>{notification.message}</span>
        </div>
      )}

      {/* Main Viewport Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Dynamic View rendering */}
        {activeTab === 'dashboard' && (
          <DashboardView
            posts={posts}
            accounts={accounts}
            credentials={credentials}
            onOpenComposer={() => {
              setEditingPost(null);
              setIsComposerOpen(true);
            }}
            onNavigateTab={(tab) => setActiveTab(tab)}
            onPublishNow={(post) => executePublishPost(post)}
            autopilotEnabled={autopilotEnabled}
            autopilotTopic={autopilotTopic}
            onToggleAutopilot={handleToggleAutopilot}
            onTriggerAutopilotPost={handleTriggerAutopilotPost}
          />
        )}

        {activeTab === 'setup' && (
          <SetupWizard
            credentials={credentials}
            onUpdateCredentials={(newCreds) => setCredentials(newCreds)}
            onTestConnection={handleTestConnection}
            testStatus={testStatus}
          />
        )}

        {activeTab === 'calendar' && (
          <CalendarView
            posts={posts}
            onSelectPost={(post) => setViewingPost(post)}
            onNewPostWithDate={(dateISO) => {
              setEditingPost({
                id: `post-${Date.now()}`,
                title: '',
                masterCaption: '',
                mediaUrls: [],
                mediaType: 'none',
                targetPlatforms: ['whatsapp', 'instagram', 'twitter', 'linkedin', 'facebook'],
                customizations: {},
                scheduledAt: dateISO,
                status: 'scheduled',
                createdAt: new Date().toISOString(),
              });
              setIsComposerOpen(true);
            }}
            onPublishNow={(post) => executePublishPost(post)}
          />
        )}

        {activeTab === 'queue' && (
          <QueueListView
            posts={posts}
            onEditPost={(post) => {
              setEditingPost(post);
              setIsComposerOpen(true);
            }}
            onPublishNow={(post) => executePublishPost(post)}
            onDeletePost={handleDeletePost}
            onOpenComposer={() => {
              setEditingPost(null);
              setIsComposerOpen(true);
            }}
          />
        )}

        {activeTab === 'accounts' && (
          <AccountsView
            accounts={accounts}
            onToggleConnect={handleToggleConnect}
            queueSlots={queueSlots}
            onAddQueueSlot={handleAddQueueSlot}
            onRemoveQueueSlot={handleRemoveQueueSlot}
          />
        )}

        {activeTab === 'logs' && (
          <DispatchLogsView
            logs={dispatchLogs}
            onClearLogs={() => {
              setDispatchLogs([]);
              showToast('Logs cleared', 'info');
            }}
          />
        )}

        {activeTab === 'architecture' && <ArchitectureGuide />}

        {activeTab === 'analytics' && <AnalyticsView posts={posts} />}
      </main>

      {/* Composer Modal */}
      <ComposerModal
        isOpen={isComposerOpen}
        onClose={() => {
          setIsComposerOpen(false);
          setEditingPost(null);
        }}
        onSavePost={handleSavePost}
        initialPost={editingPost}
        accounts={accounts}
      />

      {/* Post Details Inspector Modal */}
      <PostDetailModal
        post={viewingPost}
        onClose={() => setViewingPost(null)}
        onEdit={(post) => {
          setViewingPost(null);
          setEditingPost(post);
          setIsComposerOpen(true);
        }}
        onPublishNow={(post) => executePublishPost(post)}
        onDelete={handleDeletePost}
        accounts={accounts}
      />

      {/* Subtle Footer */}
      <footer className="border-t border-neutral-800/80 px-6 py-4 text-center text-xs text-neutral-400">
        <span>OmniPost Multi-Platform Publishing Studio</span>
        <span aria-hidden="true" className="mx-2">·</span>
        <span>WhatsApp · Instagram · Facebook · X (Twitter) · LinkedIn · Threads · Pinterest</span>
      </footer>
    </div>
  );
}
