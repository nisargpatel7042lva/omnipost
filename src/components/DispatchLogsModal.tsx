import React, { useState } from 'react';
import { DispatchLog, SocialPlatform } from '../types/social';
import { PLATFORM_CONFIGS } from '../data/mockData';
import { 
  Activity, CheckCircle2, ChevronDown, ChevronRight, 
  Terminal, Search, Download, Trash2, ArrowUpRight
} from 'lucide-react';

interface DispatchLogsProps {
  logs: DispatchLog[];
  onClearLogs: () => void;
}

export const DispatchLogsView: React.FC<DispatchLogsProps> = ({ logs, onClearLogs }) => {
  const [selectedLogId, setSelectedLogId] = useState<string | null>(logs[0]?.id || null);
  const [searchTerm, setSearchTerm] = useState('');
  const [platformFilter, setPlatformFilter] = useState<SocialPlatform | 'all'>('all');

  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      log.postTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.endpoint.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPlatform = platformFilter === 'all' || log.platform === platformFilter;
    return matchesSearch && matchesPlatform;
  });

  const selectedLog = logs.find((l) => l.id === selectedLogId) || filteredLogs[0];

  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify(logs, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `omnipost-dispatch-logs-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      {/* Header and Filter */}
      <div className="p-4 bg-neutral-900 border border-neutral-800 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-neutral-100 flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" />
            <span>API Auto-Dispatch & Delivery Logs</span>
          </h3>
          <p className="text-xs text-neutral-400 mt-0.5">
            Real-time webhook and REST API responses received from Instagram, X, Facebook, and LinkedIn.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search endpoints..."
              className="pl-8 pr-3 py-1.5 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-neutral-200 placeholder-neutral-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <button
            onClick={handleExportJSON}
            disabled={logs.length === 0}
            className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 disabled:opacity-50 text-neutral-200 rounded-lg text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Logs</span>
          </button>

          <button
            onClick={onClearLogs}
            disabled={logs.length === 0}
            className="p-1.5 hover:bg-neutral-800 text-neutral-500 hover:text-rose-400 rounded-lg transition-colors cursor-pointer"
            title="Clear logs"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {logs.length === 0 ? (
        <div className="p-12 text-center bg-neutral-900 border border-neutral-800 rounded-xl space-y-3">
          <Terminal className="w-10 h-10 text-neutral-600 mx-auto" />
          <h4 className="text-sm font-medium text-neutral-200">No dispatch events recorded yet</h4>
          <p className="text-xs text-neutral-400 max-w-sm mx-auto">
            When a post hits its scheduled timestamp (or when you click "Publish Now"), delivery requests to Meta and X will stream here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Logs List Table */}
          <div className="lg:col-span-6 bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden shadow-xl max-h-[560px] flex flex-col">
            <div className="px-4 py-3 border-b border-neutral-800 bg-neutral-950/60 flex items-center justify-between text-xs text-neutral-400 font-medium">
              <span>Event Stream ({filteredLogs.length})</span>
              <span>Status · Latency</span>
            </div>

            <div className="divide-y divide-neutral-800/80 overflow-y-auto flex-1">
              {filteredLogs.map((log) => {
                const config = PLATFORM_CONFIGS[log.platform];
                const isSelected = selectedLog?.id === log.id;
                const timeString = new Date(log.timestamp).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit',
                });

                return (
                  <div
                    key={log.id}
                    onClick={() => setSelectedLogId(log.id)}
                    className={`p-3 text-left transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-indigo-950/40 border-l-2 border-indigo-500'
                        : 'hover:bg-neutral-800/40'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] font-medium border ${config.badgeBg}`}
                        >
                          {config.name}
                        </span>
                        <span className="text-[11px] font-mono tabular-nums text-neutral-400">
                          {timeString}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-neutral-200 truncate">
                        {log.postTitle}
                      </p>
                      <p className="text-[10px] text-neutral-500 font-mono truncate">
                        {log.endpoint}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-emerald-400">
                        <CheckCircle2 className="w-3 h-3" />
                        {log.httpStatus} OK
                      </span>
                      <p className="text-[10px] font-mono tabular-nums text-neutral-400 mt-0.5">
                        {log.durationMs}ms
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Log Detail Inspector */}
          <div className="lg:col-span-6 bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden shadow-xl flex flex-col max-h-[560px]">
            {selectedLog ? (
              <>
                <div className="px-4 py-3 border-b border-neutral-800 bg-neutral-950/80 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-indigo-400" />
                    <span className="text-xs font-semibold text-neutral-200">
                      HTTP Request & Response Inspector
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950/80 text-emerald-400 border border-emerald-800/40">
                    HTTP {selectedLog.httpStatus} OK
                  </span>
                </div>

                <div className="p-4 overflow-y-auto space-y-4 text-xs font-mono">
                  {/* Endpoint Row */}
                  <div>
                    <span className="text-neutral-500 text-[10px] block uppercase">Request Target</span>
                    <p className="text-neutral-200 bg-neutral-950 p-2 rounded border border-neutral-800 break-all select-all">
                      POST {selectedLog.endpoint}
                    </p>
                  </div>

                  {/* Headers */}
                  <div>
                    <span className="text-neutral-500 text-[10px] block uppercase">Headers</span>
                    <div className="bg-neutral-950 p-2.5 rounded border border-neutral-800 text-[11px] text-neutral-300 space-y-1">
                      <p><span className="text-neutral-500">Authorization:</span> Bearer oauth2_token_••••••••••••</p>
                      <p><span className="text-neutral-500">Content-Type:</span> application/json</p>
                      <p><span className="text-neutral-500">User-Agent:</span> OmniPost-Dispatcher/2.4 (CloudTasks)</p>
                      <p><span className="text-neutral-500">X-Correlation-ID:</span> {selectedLog.id}</p>
                    </div>
                  </div>

                  {/* Response Payload */}
                  <div>
                    <span className="text-neutral-500 text-[10px] block uppercase">Response Body (JSON)</span>
                    <pre className="bg-neutral-950 p-3 rounded border border-neutral-800 text-[11px] text-emerald-400 overflow-x-auto select-all">
                      {JSON.stringify(selectedLog.responsePayload, null, 2)}
                    </pre>
                  </div>

                  {/* Delivery Timestamp */}
                  <div className="pt-2 text-[10px] text-neutral-500 flex items-center justify-between border-t border-neutral-800">
                    <span>Delivered at: {new Date(selectedLog.timestamp).toISOString()}</span>
                    <span>Latency: {selectedLog.durationMs}ms</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="p-12 text-center text-xs text-neutral-500">
                Select an event from the stream to view full HTTP headers and response body.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
