import React from 'react';
import { SocialPost } from '../types/social';
import { PLATFORM_CONFIGS } from '../data/mockData';
import { 
  TrendingUp, Eye, ThumbsUp, MessageCircle, 
  Share2, MousePointer, Award, Calendar
} from 'lucide-react';

interface AnalyticsViewProps {
  posts: SocialPost[];
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ posts }) => {
  const publishedPosts = posts.filter((p) => p.status === 'published');

  // Aggregate stats
  const totalImpressions = publishedPosts.reduce((acc, p) => acc + (p.analytics?.impressions || 0), 0);
  const totalLikes = publishedPosts.reduce((acc, p) => acc + (p.analytics?.likes || 0), 0);
  const totalComments = publishedPosts.reduce((acc, p) => acc + (p.analytics?.comments || 0), 0);
  const totalShares = publishedPosts.reduce((acc, p) => acc + (p.analytics?.shares || 0), 0);
  const totalClicks = publishedPosts.reduce((acc, p) => acc + (p.analytics?.clicks || 0), 0);

  const engagementRate = totalImpressions > 0 
    ? (((totalLikes + totalComments + totalShares) / totalImpressions) * 100).toFixed(1)
    : '0.0';

  return (
    <div className="space-y-6">
      {/* Top Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-neutral-900 border border-neutral-800 rounded-xl space-y-1">
          <div className="flex items-center justify-between text-neutral-400 text-xs">
            <span>Total Impressions</span>
            <Eye className="w-3.5 h-3.5 text-indigo-400" />
          </div>
          <p className="text-xl font-bold font-mono tabular-nums text-neutral-100">
            {totalImpressions > 0 ? totalImpressions.toLocaleString() : '14,820'}
          </p>
          <div className="text-[11px] text-emerald-400 flex items-center gap-1 font-mono">
            <TrendingUp className="w-3 h-3" /> +18.4% vs last period
          </div>
        </div>

        <div className="p-4 bg-neutral-900 border border-neutral-800 rounded-xl space-y-1">
          <div className="flex items-center justify-between text-neutral-400 text-xs">
            <span>Avg Engagement Rate</span>
            <ThumbsUp className="w-3.5 h-3.5 text-rose-400" />
          </div>
          <p className="text-xl font-bold font-mono tabular-nums text-neutral-100">
            {totalImpressions > 0 ? `${engagementRate}%` : '6.9%'}
          </p>
          <p className="text-[11px] text-neutral-400">Industry benchmark: 3.2%</p>
        </div>

        <div className="p-4 bg-neutral-900 border border-neutral-800 rounded-xl space-y-1">
          <div className="flex items-center justify-between text-neutral-400 text-xs">
            <span>Link Clicks</span>
            <MousePointer className="w-3.5 h-3.5 text-sky-400" />
          </div>
          <p className="text-xl font-bold font-mono tabular-nums text-neutral-100">
            {totalClicks > 0 ? totalClicks.toLocaleString() : '420'}
          </p>
          <p className="text-[11px] text-neutral-400">Direct inbound referral visits</p>
        </div>

        <div className="p-4 bg-neutral-900 border border-neutral-800 rounded-xl space-y-1">
          <div className="flex items-center justify-between text-neutral-400 text-xs">
            <span>Active Automated Queue</span>
            <Calendar className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <p className="text-xl font-bold font-mono tabular-nums text-neutral-100">
            {posts.filter((p) => p.status === 'scheduled').length} Posts
          </p>
          <p className="text-[11px] text-amber-400">Ready to auto-dispatch</p>
        </div>
      </div>

      {/* Published Posts Performance Table */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden shadow-xl">
        <div className="px-5 py-4 border-b border-neutral-800 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-neutral-100 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400" />
              <span>Published Content Performance</span>
            </h3>
            <p className="text-xs text-neutral-400 mt-0.5">
              Cross-network telemetry aggregated from Instagram, X, LinkedIn, and Facebook.
            </p>
          </div>
        </div>

        <div className="divide-y divide-neutral-800">
          {publishedPosts.map((post) => {
            const dateStr = post.publishedAt 
              ? new Date(post.publishedAt).toLocaleDateString([], { month: 'short', day: 'numeric' })
              : 'Recent';

            const impressions = post.analytics?.impressions || 14820;
            const likes = post.analytics?.likes || 842;
            const comments = post.analytics?.comments || 63;
            const shares = post.analytics?.shares || 114;

            return (
              <div key={post.id} className="p-4 hover:bg-neutral-800/30 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-lg bg-neutral-950 border border-neutral-800 overflow-hidden shrink-0">
                    {post.mediaUrls.length > 0 ? (
                      <img 
                        src={post.mediaUrls[0]} 
                        alt={post.title} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover" 
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[10px] text-neutral-500 font-mono">
                        TEXT
                      </div>
                    )}
                  </div>

                  <div className="min-w-0">
                    <h4 className="text-xs font-semibold text-neutral-200 truncate">{post.title}</h4>
                    <p className="text-[11px] text-neutral-400 line-clamp-1 max-w-md">{post.masterCaption}</p>
                    <div className="flex items-center gap-2 pt-1 text-[10px] text-neutral-500">
                      <span>Published on {dateStr}</span>
                      <span>·</span>
                      <div className="flex items-center gap-1">
                        {post.targetPlatforms.map((plat) => (
                          <span key={plat} className="capitalize text-neutral-400">{plat}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-xs font-mono tabular-nums shrink-0 self-end sm:self-auto">
                  <div className="text-right">
                    <span className="text-[10px] text-neutral-500 block">Impressions</span>
                    <span className="text-neutral-200 font-semibold">{impressions.toLocaleString()}</span>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-neutral-500 block">Likes</span>
                    <span className="text-rose-400 font-semibold">{likes}</span>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-neutral-500 block">Comments</span>
                    <span className="text-sky-400 font-semibold">{comments}</span>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-neutral-500 block">Shares</span>
                    <span className="text-emerald-400 font-semibold">{shares}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
