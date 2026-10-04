import React, { useState } from 'react';
import { SocialPost, SocialPlatform } from '../types/social';
import { PLATFORM_CONFIGS } from '../data/mockData';
import { 
  ChevronLeft, ChevronRight, Calendar as CalendarIcon, 
  Clock, Plus, Filter, CheckCircle2, Play
} from 'lucide-react';

interface CalendarViewProps {
  posts: SocialPost[];
  onSelectPost: (post: SocialPost) => void;
  onNewPostWithDate: (dateISO: string) => void;
  onPublishNow: (post: SocialPost) => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({
  posts,
  onSelectPost,
  onNewPostWithDate,
  onPublishNow,
}) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedFilterPlatform, setSelectedFilterPlatform] = useState<SocialPlatform | 'all'>('all');

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Days in month calculation
  const firstDayIndex = new Date(year, month, 1).getDay();
  const totalDaysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();

  // Navigation
  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));
  const goToToday = () => setCurrentDate(new Date());

  // Filter posts
  const filteredPosts = posts.filter((post) => {
    if (selectedFilterPlatform === 'all') return true;
    return post.targetPlatforms.includes(selectedFilterPlatform);
  });

  // Group posts by YYYY-MM-DD
  const postsByDate: Record<string, SocialPost[]> = {};
  filteredPosts.forEach((post) => {
    const dateKey = post.scheduledAt.slice(0, 10);
    if (!postsByDate[dateKey]) postsByDate[dateKey] = [];
    postsByDate[dateKey].push(post);
  });

  return (
    <div className="space-y-4">
      {/* Calendar Controls Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-neutral-900 border border-neutral-800 rounded-xl">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <button
              onClick={prevMonth}
              className="p-1.5 text-neutral-400 hover:text-neutral-100 hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer"
              title="Previous Month"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextMonth}
              className="p-1.5 text-neutral-400 hover:text-neutral-100 hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer"
              title="Next Month"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <h2 className="text-base font-bold text-neutral-100 min-w-[160px]">
            {monthNames[month]} {year}
          </h2>

          <button
            onClick={goToToday}
            className="px-2.5 py-1 text-xs font-medium text-neutral-300 hover:text-white bg-neutral-800 hover:bg-neutral-700 rounded-md transition-colors cursor-pointer"
          >
            Today
          </button>
        </div>

        {/* Platform Filter Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <span className="text-xs text-neutral-500 mr-1 flex items-center gap-1">
            <Filter className="w-3 h-3" /> Filter:
          </span>
          <button
            onClick={() => setSelectedFilterPlatform('all')}
            className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
              selectedFilterPlatform === 'all'
                ? 'bg-neutral-800 text-white shadow-sm'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            All Platforms
          </button>
          {(['whatsapp', 'instagram', 'twitter', 'linkedin', 'facebook'] as SocialPlatform[]).map((platform) => (
            <button
              key={platform}
              onClick={() => setSelectedFilterPlatform(platform)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors capitalize cursor-pointer ${
                selectedFilterPlatform === platform
                  ? 'bg-neutral-800 text-white shadow-sm'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              {platform}
            </button>
          ))}
        </div>
      </div>

      {/* Calendar Grid Container */}
      <div className="border border-neutral-800 rounded-xl overflow-hidden bg-neutral-900 shadow-xl">
        {/* Days Header */}
        <div className="grid grid-cols-7 border-b border-neutral-800 bg-neutral-950/80 text-center py-2.5 text-xs font-semibold text-neutral-400 uppercase tracking-wider">
          {daysOfWeek.map((day) => (
            <div key={day}>{day}</div>
          ))}
        </div>

        {/* Day Cells Grid */}
        <div className="grid grid-cols-7 divide-x divide-y divide-neutral-800/80 bg-neutral-950/30">
          {/* Previous month padding days */}
          {Array.from({ length: firstDayIndex }).map((_, i) => {
            const dayNum = prevMonthDays - firstDayIndex + i + 1;
            return (
              <div
                key={`prev-${i}`}
                className="min-h-[110px] p-2 bg-neutral-950/60 opacity-30 text-xs text-neutral-500"
              >
                <span>{dayNum}</span>
              </div>
            );
          })}

          {/* Current month days */}
          {Array.from({ length: totalDaysInMonth }).map((_, i) => {
            const dayNum = i + 1;
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
            const dayPosts = postsByDate[dateStr] || [];
            
            const isToday =
              new Date().toISOString().slice(0, 10) === dateStr;

            return (
              <div
                key={`current-${dayNum}`}
                className={`min-h-[120px] p-2 flex flex-col justify-between group transition-colors hover:bg-neutral-800/30 ${
                  isToday ? 'bg-indigo-950/15' : ''
                }`}
              >
                {/* Day Header */}
                <div className="flex items-center justify-between mb-1">
                  <span
                    className={`text-xs font-semibold font-mono tabular-nums ${
                      isToday
                        ? 'w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center'
                        : 'text-neutral-400'
                    }`}
                  >
                    {dayNum}
                  </span>

                  {/* Add post button on hover */}
                  <button
                    onClick={() => {
                      const d = new Date(year, month, dayNum, 10, 0, 0);
                      onNewPostWithDate(d.toISOString());
                    }}
                    title={`Schedule post for ${dateStr}`}
                    className="opacity-0 group-hover:opacity-100 p-1 hover:bg-neutral-800 text-neutral-400 hover:text-neutral-100 rounded transition-opacity cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Posts in this day */}
                <div className="space-y-1.5 flex-1 overflow-y-auto max-h-[90px] pr-0.5">
                  {dayPosts.map((post) => {
                    const postTime = new Date(post.scheduledAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    });
                    const isPublished = post.status === 'published';

                    return (
                      <div
                        key={post.id}
                        onClick={() => onSelectPost(post)}
                        className={`p-1.5 rounded-lg border text-left cursor-pointer transition-all hover:scale-[1.02] ${
                          isPublished
                            ? 'bg-emerald-950/30 border-emerald-500/30 hover:border-emerald-500/50'
                            : 'bg-neutral-800/90 border-neutral-700 hover:border-indigo-500/60 shadow-sm'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[10px] text-neutral-400 mb-0.5 font-mono tabular-nums">
                          <span className="flex items-center gap-1">
                            <Clock className="w-2.5 h-2.5 text-indigo-400" />
                            {postTime}
                          </span>

                          {/* Platform dots */}
                          <div className="flex items-center gap-1">
                            {post.targetPlatforms.map((plat) => (
                              <span
                                key={plat}
                                className="w-1.5 h-1.5 rounded-full"
                                style={{ backgroundColor: PLATFORM_CONFIGS[plat].color }}
                                title={PLATFORM_CONFIGS[plat].name}
                              />
                            ))}
                          </div>
                        </div>

                        <p className="text-xs font-medium text-neutral-200 line-clamp-1">
                          {post.title}
                        </p>

                        {/* Status chip */}
                        <div className="flex items-center justify-between mt-1 text-[9px]">
                          {isPublished ? (
                            <span className="text-emerald-400 flex items-center gap-0.5">
                              <CheckCircle2 className="w-2.5 h-2.5" /> Published
                            </span>
                          ) : (
                            <span className="text-amber-400">Scheduled</span>
                          )}

                          {!isPublished && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onPublishNow(post);
                              }}
                              title="Publish immediately"
                              className="text-neutral-400 hover:text-amber-300 p-0.5"
                            >
                              <Play className="w-2.5 h-2.5 fill-current" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {/* Next month padding to fill out 35 or 42 grid slots */}
          {(() => {
            const currentTotal = firstDayIndex + totalDaysInMonth;
            const remaining = currentTotal % 7 === 0 ? 0 : 7 - (currentTotal % 7);
            return Array.from({ length: remaining }).map((_, i) => (
              <div
                key={`next-${i}`}
                className="min-h-[110px] p-2 bg-neutral-950/60 opacity-30 text-xs text-neutral-500"
              >
                <span>{i + 1}</span>
              </div>
            ));
          })()}
        </div>
      </div>
    </div>
  );
};
