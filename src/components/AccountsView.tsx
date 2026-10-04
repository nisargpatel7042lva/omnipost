import React, { useState } from 'react';
import { SocialAccount, QueueSlot, BestTimeRecommendation } from '../types/social';
import { PLATFORM_CONFIGS, BEST_TIME_RECOMMENDATIONS } from '../data/mockData';
import { 
  CheckCircle2, Plus, Trash2, Clock, 
  ExternalLink, Sparkles, AlertCircle, RefreshCw
} from 'lucide-react';

interface AccountsViewProps {
  accounts: SocialAccount[];
  onToggleConnect: (accountId: string) => void;
  queueSlots: QueueSlot[];
  onAddQueueSlot: (slot: Omit<QueueSlot, 'id'>) => void;
  onRemoveQueueSlot: (slotId: string) => void;
}

export const AccountsView: React.FC<AccountsViewProps> = ({
  accounts,
  onToggleConnect,
  queueSlots,
  onAddQueueSlot,
  onRemoveQueueSlot,
}) => {
  const [newSlotDay, setNewSlotDay] = useState(1);
  const [newSlotTime, setNewSlotTime] = useState('10:00');
  const [newSlotLabel, setNewSlotLabel] = useState('Mid-Morning Post');

  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const handleCreateSlot = (e: React.FormEvent) => {
    e.preventDefault();
    onAddQueueSlot({
      dayOfWeek: newSlotDay,
      time: newSlotTime,
      label: `${days[newSlotDay]} ${newSlotTime} (${newSlotLabel})`,
    });
    setNewSlotLabel('');
  };

  return (
    <div className="space-y-8">
      {/* Connected Accounts Section */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-800 pb-4">
          <div>
            <h3 className="text-sm font-semibold text-neutral-100">Connected Publishing Channels</h3>
            <p className="text-xs text-neutral-400 mt-0.5">
              OmniPost authenticates directly with each network via OAuth 2.0 to deliver posts into your profile and pages.
            </p>
          </div>
          <span className="text-xs text-neutral-400 font-mono tabular-nums">
            {accounts.filter((a) => a.connected).length} of {accounts.length} active
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {accounts.map((account) => {
            const config = PLATFORM_CONFIGS[account.platform];
            return (
              <div
                key={account.id}
                className={`p-4 rounded-xl border transition-all ${
                  account.connected
                    ? 'bg-neutral-950/70 border-neutral-800 hover:border-neutral-700'
                    : 'bg-neutral-950/30 border-neutral-900 opacity-60'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={account.avatar}
                      alt={account.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full object-cover border border-neutral-800"
                    />
                    <div>
                      <h4 className="text-xs font-semibold text-neutral-200 flex items-center gap-1.5">
                        <span>{account.name}</span>
                        {account.connected && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        )}
                      </h4>
                      <p className="text-[11px] text-neutral-400">{account.handle}</p>
                    </div>
                  </div>

                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-medium border ${config.badgeBg}`}
                  >
                    {config.name}
                  </span>
                </div>

                {/* API Scope info */}
                <div className="mt-3 pt-3 border-t border-neutral-800/80 text-[10px] space-y-1">
                  <div className="flex items-center justify-between text-neutral-400">
                    <span>Audience Reach</span>
                    <span className="font-mono tabular-nums text-neutral-200">
                      {account.followersCount.toLocaleString()} followers
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-neutral-500">
                    <span>Token Scope</span>
                    <span className="font-mono truncate max-w-[140px]" title={account.apiScope}>
                      {account.apiScope}
                    </span>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between pt-2">
                  <span className="text-[10px] text-neutral-500">
                    Sync: {account.lastSync}
                  </span>

                  <button
                    onClick={() => onToggleConnect(account.id)}
                    className={`px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                      account.connected
                        ? 'text-neutral-400 hover:text-rose-400 hover:bg-neutral-800'
                        : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                    }`}
                  >
                    {account.connected ? 'Disconnect' : 'Connect Account'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Auto-Queue Schedule Slots */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-neutral-900 border border-neutral-800 rounded-xl p-5 shadow-xl space-y-4">
          <div className="border-b border-neutral-800 pb-3 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-neutral-100">Recurring Queue Slots</h3>
              <p className="text-xs text-neutral-400 mt-0.5">
                When you click "Add to Queue", posts automatically fill the next open slot in this calendar.
              </p>
            </div>
            <Clock className="w-4 h-4 text-indigo-400" />
          </div>

          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {queueSlots.map((slot) => (
              <div
                key={slot.id}
                className="p-3 bg-neutral-950 border border-neutral-800 rounded-lg flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-indigo-500" />
                  <span className="font-semibold text-neutral-200">{days[slot.dayOfWeek]}</span>
                  <span className="font-mono tabular-nums text-indigo-400 bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-800/40">
                    {slot.time}
                  </span>
                  <span className="text-neutral-500 hidden sm:inline">{slot.label}</span>
                </div>

                <button
                  onClick={() => onRemoveQueueSlot(slot.id)}
                  className="p-1 text-neutral-500 hover:text-rose-400 rounded transition-colors cursor-pointer"
                  title="Remove Slot"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          {/* Add New Slot Form */}
          <form
            onSubmit={handleCreateSlot}
            className="pt-3 border-t border-neutral-800 flex flex-wrap gap-2 items-end"
          >
            <div className="w-28">
              <label className="block text-[10px] text-neutral-400 mb-1">Day</label>
              <select
                value={newSlotDay}
                onChange={(e) => setNewSlotDay(Number(e.target.value))}
                className="w-full px-2 py-1.5 bg-neutral-950 border border-neutral-800 rounded text-xs text-neutral-200"
              >
                {days.map((d, i) => (
                  <option key={i} value={i}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div className="w-24">
              <label className="block text-[10px] text-neutral-400 mb-1">Time</label>
              <input
                type="time"
                value={newSlotTime}
                onChange={(e) => setNewSlotTime(e.target.value)}
                className="w-full px-2 py-1.5 bg-neutral-950 border border-neutral-800 rounded text-xs text-neutral-200 font-mono"
              />
            </div>

            <div className="flex-1 min-w-[120px]">
              <label className="block text-[10px] text-neutral-400 mb-1">Label</label>
              <input
                type="text"
                value={newSlotLabel}
                onChange={(e) => setNewSlotLabel(e.target.value)}
                placeholder="e.g. Afternoon Peak"
                className="w-full px-2 py-1.5 bg-neutral-950 border border-neutral-800 rounded text-xs text-neutral-200"
              />
            </div>

            <button
              type="submit"
              className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-100 rounded text-xs font-medium transition-colors cursor-pointer flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Slot</span>
            </button>
          </form>
        </div>

        {/* Best Times Recommendation Card */}
        <div className="lg:col-span-5 bg-neutral-900 border border-neutral-800 rounded-xl p-5 shadow-xl space-y-4">
          <div className="border-b border-neutral-800 pb-3 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-neutral-100">Best Times to Post</h3>
              <p className="text-xs text-neutral-400 mt-0.5">
                Aggregated industry benchmark data for peak social engagement.
              </p>
            </div>
            <Sparkles className="w-4 h-4 text-amber-400" />
          </div>

          <div className="space-y-3">
            {BEST_TIME_RECOMMENDATIONS.map((rec) => {
              const config = PLATFORM_CONFIGS[rec.platform];
              return (
                <div key={rec.platform} className="p-3 bg-neutral-950 rounded-lg border border-neutral-800/80 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-neutral-200 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: config.color }} />
                      {config.name}
                    </span>
                    <span className="text-[11px] text-amber-400 font-medium">
                      {rec.bestDay}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {rec.bestTimes.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 bg-neutral-900 border border-neutral-800 rounded text-[10px] font-mono text-neutral-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <p className="text-[10px] text-neutral-400 leading-normal pt-0.5">
                    {rec.peakEngagementReason}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
