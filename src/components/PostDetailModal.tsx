import React, { useState } from 'react';
import { SocialPost, SocialAccount, SocialPlatform } from '../types/social';
import { PLATFORM_CONFIGS } from '../data/mockData';
import { PlatformPreview } from './PlatformPreview';
import { 
  X, Calendar, Clock, Play, Edit3, Trash2, 
  ExternalLink, CheckCircle2, Globe 
} from 'lucide-react';

interface PostDetailModalProps {
  post: SocialPost | null;
  onClose: () => void;
  onEdit: (post: SocialPost) => void;
  onPublishNow: (post: SocialPost) => void;
  onDelete: (postId: string) => void;
  accounts: SocialAccount[];
}

export const PostDetailModal: React.FC<PostDetailModalProps> = ({
  post,
  onClose,
  onEdit,
  onPublishNow,
  onDelete,
  accounts,
}) => {
  if (!post) return null;

  const [previewPlatform, setPreviewPlatform] = useState<SocialPlatform>(
    post.targetPlatforms[0] || 'instagram'
  );

  const isPublished = post.status === 'published';
  const dateFormatted = new Date(post.scheduledAt).toLocaleString([], {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden my-6 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-800 bg-neutral-950/60">
          <div className="flex items-center gap-3">
            <h3 className="text-base font-semibold text-neutral-100">{post.title}</h3>
            {isPublished ? (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Published
              </span>
            ) : (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
                Scheduled
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-neutral-100 hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-neutral-800">
          {/* Left: Metadata & Copy */}
          <div className="md:col-span-7 p-6 space-y-4">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                Scheduled Execution Time
              </span>
              <p className="text-xs font-mono tabular-nums text-neutral-200 mt-1 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                {dateFormatted}
              </p>
            </div>

            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                Target Networks ({post.targetPlatforms.length})
              </span>
              <div className="flex flex-wrap gap-2 mt-1.5">
                {post.targetPlatforms.map((plat) => {
                  const config = PLATFORM_CONFIGS[plat];
                  return (
                    <span
                      key={plat}
                      className={`px-2 py-1 rounded text-xs font-medium border ${config.badgeBg}`}
                    >
                      {config.name}
                    </span>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                Master Caption
              </span>
              <div className="p-3 bg-neutral-950 rounded-lg border border-neutral-800 text-xs text-neutral-200 whitespace-pre-line mt-1.5 leading-relaxed max-h-48 overflow-y-auto">
                {post.masterCaption}
              </div>
            </div>

            {/* Platform Customizations */}
            {Object.keys(post.customizations || {}).length > 0 && (
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                  Channel Overrides & First Comments
                </span>
                <div className="space-y-2 mt-1.5">
                  {Object.entries(post.customizations).map(([plat, custom]) => {
                    if (!custom?.enabled) return null;
                    return (
                      <div key={plat} className="p-2.5 bg-neutral-950/60 rounded border border-neutral-800 text-xs">
                        <span className="font-semibold capitalize text-indigo-400">{plat}:</span>
                        {custom.caption && (
                          <p className="text-neutral-300 mt-1 whitespace-pre-line">{custom.caption}</p>
                        )}
                        {custom.firstComment && (
                          <p className="text-rose-400 text-[11px] mt-1">First comment: {custom.firstComment}</p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Media list */}
            {post.mediaUrls.length > 0 && (
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                  Media Assets ({post.mediaUrls.length})
                </span>
                <div className="flex gap-2 mt-1.5 overflow-x-auto">
                  {post.mediaUrls.map((url, i) => (
                    <img
                      key={i}
                      src={url}
                      alt={`Media ${i + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-lg object-cover border border-neutral-800"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Live Preview */}
          <div className="md:col-span-5 p-6 bg-neutral-950/40 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                  Feed Preview
                </span>
                <div className="flex items-center gap-1 bg-neutral-900 p-0.5 rounded border border-neutral-800">
                  {post.targetPlatforms.map((plat) => (
                    <button
                      key={plat}
                      onClick={() => setPreviewPlatform(plat)}
                      className={`px-2 py-0.5 text-[10px] rounded capitalize transition-colors cursor-pointer ${
                        previewPlatform === plat
                          ? 'bg-neutral-800 text-white shadow'
                          : 'text-neutral-400 hover:text-neutral-200'
                      }`}
                    >
                      {plat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="py-2">
                <PlatformPreview
                  platform={previewPlatform}
                  post={post}
                  account={accounts.find((a) => a.platform === previewPlatform)}
                />
              </div>
            </div>

            {/* Footer action buttons */}
            <div className="pt-4 border-t border-neutral-800 flex items-center justify-between">
              <button
                onClick={() => {
                  onDelete(post.id);
                  onClose();
                }}
                className="p-2 text-neutral-500 hover:text-rose-400 rounded-lg hover:bg-neutral-800 transition-colors cursor-pointer"
                title="Delete Post"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    onEdit(post);
                    onClose();
                  }}
                  className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 rounded-lg text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit Post</span>
                </button>

                {!isPublished && (
                  <button
                    onClick={() => {
                      onPublishNow(post);
                      onClose();
                    }}
                    className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm shadow-indigo-600/30"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Publish Now</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
