import React, { useState, useEffect } from 'react';
import { SocialPost } from '../types/social';
import { PLATFORM_CONFIGS } from '../data/mockData';
import { 
  Clock, Play, Edit3, Trash2, Calendar, 
  Sparkles, AlertCircle, ArrowUpRight 
} from 'lucide-react';

interface QueueListViewProps {
  posts: SocialPost[];
  onEditPost: (post: SocialPost) => void;
  onPublishNow: (post: SocialPost) => void;
  onDeletePost: (postId: string) => void;
  onOpenComposer: () => void;
}

export const QueueListView: React.FC<QueueListViewProps> = ({
  posts,
  onEditPost,
  onPublishNow,
  onDeletePost,
  onOpenComposer,
}) => {
  // Filter only scheduled or pending posts
  const queuePosts = posts
    .filter((p) => p.status === 'scheduled')
    .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime());

  // Clock countdown state
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const nextPost = queuePosts[0];

  // Helper for human countdown
  const getCountdownString = (isoDate: string) => {
    const diffMs = new Date(isoDate).getTime() - now;
    if (diffMs <= 0) return 'Due now (auto-dispatching)';
    const totalSeconds = Math.floor(diffMs / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (hours > 24) {
      const days = Math.floor(hours / 24);
      return `In ${days} day${days > 1 ? 's' : ''}`;
    }
    if (hours > 0) {
      return `In ${hours}h ${minutes}m ${seconds}s`;
    }
    return `In ${minutes}m ${seconds}s`;
  };

  return (
    <div className="space-y-6">
      {/* Top Banner: Next Post Countdown Hero */}
      {nextPost && (
        <div className="p-5 bg-gradient-to-r from-neutral-900 via-neutral-900 to-indigo-950/40 border border-neutral-800 rounded-2xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs text-amber-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span>Next Scheduled Dispatch</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums font-semibold">{getCountdownString(nextPost.scheduledAt)}</span>
            </div>

            <h3 className="text-base font-bold text-neutral-100">{nextPost.title}</h3>

            <p className="text-xs text-neutral-400 line-clamp-1 max-w-2xl">
              {nextPost.masterCaption}
            </p>

            <div className="flex items-center gap-3 pt-1 text-xs text-neutral-500">
              <span className="flex items-center gap-1 font-mono tabular-nums">
                <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                {new Date(nextPost.scheduledAt).toLocaleString([], {
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
              <span aria-hidden="true">·</span>
              <span>Platforms: {nextPost.targetPlatforms.map((p) => PLATFORM_CONFIGS[p].name).join(', ')}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto shrink-0">
            <button
              onClick={() => onPublishNow(nextPost)}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition-all shadow-sm shadow-indigo-600/30 cursor-pointer flex items-center gap-1.5 whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Publish Now (Test Dispatch)</span>
            </button>
            <button
              onClick={() => onEditPost(nextPost)}
              className="p-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white rounded-lg transition-colors cursor-pointer"
              title="Edit Post"
            >
              <Edit3 className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Queue List */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden shadow-xl">
        <div className="px-5 py-4 border-b border-neutral-800 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-neutral-100">Scheduled Queue Pipeline</h3>
            <p className="text-xs text-neutral-400 mt-0.5">
              Posts will be automatically dispatched at their designated time without human intervention.
            </p>
          </div>

          <span className="px-2.5 py-1 text-xs font-mono tabular-nums rounded-md bg-neutral-800 text-neutral-300 border border-neutral-700">
            {queuePosts.length} post{queuePosts.length !== 1 ? 's' : ''} in queue
          </span>
        </div>

        {queuePosts.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <Clock className="w-10 h-10 text-neutral-600 mx-auto" />
            <h4 className="text-sm font-medium text-neutral-200">Your scheduling queue is empty</h4>
            <p className="text-xs text-neutral-400 max-w-sm mx-auto">
              Compose a post and schedule it across Instagram, LinkedIn, X, and Facebook to keep your feed active while you sleep.
            </p>
            <button
              onClick={onOpenComposer}
              className="mt-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Create First Queued Post</span>
            </button>
          </div>
        ) : (
          <div className="divide-y divide-neutral-800/80">
            {queuePosts.map((post, index) => {
              const dateObj = new Date(post.scheduledAt);
              const formattedDate = dateObj.toLocaleDateString([], {
                weekday: 'short',
                month: 'short',
                day: 'numeric',
              });
              const formattedTime = dateObj.toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              });
              const countdown = getCountdownString(post.scheduledAt);

              return (
                <div
                  key={post.id}
                  className="p-4 hover:bg-neutral-800/30 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    {/* Index or thumbnail */}
                    <div className="w-14 h-14 rounded-lg bg-neutral-950 border border-neutral-800 overflow-hidden shrink-0 flex items-center justify-center relative">
                      {post.mediaUrls.length > 0 ? (
                        <img
                          src={post.mediaUrls[0]}
                          alt="Media preview"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="font-mono text-xs text-neutral-500 font-semibold">
                          #{index + 1}
                        </span>
                      )}
                      {post.mediaUrls.length > 1 && (
                        <span className="absolute bottom-0.5 right-0.5 px-1 bg-black/80 rounded text-[9px] text-white">
                          +{post.mediaUrls.length - 1}
                        </span>
                      )}
                    </div>

                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-semibold text-neutral-200">
                          {post.title}
                        </span>
                        <span className="text-[11px] text-amber-400 font-mono tabular-nums">
                          ({countdown})
                        </span>
                      </div>

                      <p className="text-xs text-neutral-400 line-clamp-1 max-w-xl">
                        {post.masterCaption}
                      </p>

                      {/* Platforms badges & Time */}
                      <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-neutral-500">
                        <span className="font-mono tabular-nums text-neutral-300">
                          {formattedDate} at {formattedTime}
                        </span>
                        <span aria-hidden="true">·</span>
                        <div className="flex items-center gap-1.5">
                          {post.targetPlatforms.map((plat) => {
                            const config = PLATFORM_CONFIGS[plat];
                            return (
                              <span
                                key={plat}
                                className={`px-1.5 py-0.5 rounded text-[10px] font-medium border ${config.badgeBg}`}
                              >
                                {config.name}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 shrink-0 self-end md:self-auto">
                    <button
                      onClick={() => onPublishNow(post)}
                      className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 hover:text-white rounded-lg text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5"
                      title="Trigger immediate dispatch"
                    >
                      <Play className="w-3 h-3 text-amber-400 fill-amber-400" />
                      <span>Publish Now</span>
                    </button>

                    <button
                      onClick={() => onEditPost(post)}
                      className="p-1.5 hover:bg-neutral-800 text-neutral-400 hover:text-neutral-100 rounded-lg transition-colors cursor-pointer"
                      title="Edit"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => onDeletePost(post.id)}
                      className="p-1.5 hover:bg-neutral-800 text-neutral-400 hover:text-rose-400 rounded-lg transition-colors cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
