import React, { useState } from 'react';
import { 
  Server, Database, Cloud, Zap, ShieldCheck, 
  Layers, ArrowRight, ExternalLink, Code2, Cpu, Check
} from 'lucide-react';

export const ArchitectureGuide: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'providers' | 'apis' | 'backend' | 'production'>('providers');

  return (
    <div className="space-y-6">
      {/* Hero Header */}
      <div className="p-6 bg-gradient-to-r from-neutral-900 via-neutral-900 to-indigo-950/40 border border-neutral-800 rounded-2xl shadow-xl space-y-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-indigo-400 uppercase tracking-wider">
          <Layers className="w-4 h-4" />
          <span>System Blueprint & Provider Analysis</span>
        </div>
        <h2 className="text-xl font-bold text-neutral-100">
          How Multi-Platform Social Schedulers Work & How to Build One
        </h2>
        <p className="text-xs text-neutral-300 max-w-3xl leading-relaxed">
          Small teams need automation to compete with agencies. Here is how modern platforms (Buffer, Hootsuite, Later, Sprout Social) architect their multi-network publishing pipelines, handle platform quirks, and execute timed dispatches reliably.
        </p>

        {/* Tab switch */}
        <div className="flex flex-wrap gap-2 pt-3">
          <button
            onClick={() => setActiveTab('providers')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              activeTab === 'providers'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-neutral-800 text-neutral-300 hover:text-white'
            }`}
          >
            1. Provider Benchmarking (Buffer vs Hootsuite vs Later)
          </button>
          <button
            onClick={() => setActiveTab('apis')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              activeTab === 'apis'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-neutral-800 text-neutral-300 hover:text-white'
            }`}
          >
            2. Platform API Workflows & Quirks
          </button>
          <button
            onClick={() => setActiveTab('backend')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              activeTab === 'backend'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-neutral-800 text-neutral-300 hover:text-white'
            }`}
          >
            3. Scheduled Dispatch Engine Architecture
          </button>
          <button
            onClick={() => setActiveTab('production')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              activeTab === 'production'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-neutral-800 text-neutral-300 hover:text-white'
            }`}
          >
            4. Production Roadmap for Small Teams
          </button>
        </div>
      </div>

      {/* Content Sections */}
      {activeTab === 'providers' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Buffer */}
            <div className="p-5 bg-neutral-900 border border-neutral-800 rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-neutral-100">Buffer Pattern</h4>
                <span className="text-[10px] bg-neutral-800 px-2 py-0.5 rounded text-neutral-300">Clean Queue</span>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Buffer pioneered the "Slot Queue". Instead of picking a date/time for each post, you establish 3 standard daily slots (e.g. 9am, 1pm, 6pm). You dump ideas in, and it auto-slots them sequentially.
              </p>
              <div className="text-[11px] text-neutral-300 space-y-1 pt-2 border-t border-neutral-800">
                <p>✓ Great for 1-2 person marketing teams</p>
                <p>✓ Minimal cognitive load</p>
                <p>✓ Native channel customization tabs</p>
              </div>
            </div>

            {/* Hootsuite */}
            <div className="p-5 bg-neutral-900 border border-neutral-800 rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-neutral-100">Hootsuite / Sprout</h4>
                <span className="text-[10px] bg-neutral-800 px-2 py-0.5 rounded text-neutral-300">Enterprise Streams</span>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Focuses on listening streams, unified social inbox, and team approval workflows (copywriter drafts → manager approves → auto-dispatched).
              </p>
              <div className="text-[11px] text-neutral-300 space-y-1 pt-2 border-t border-neutral-800">
                <p>✓ Multi-step approval chains</p>
                <p>✓ Real-time listening & comment replies</p>
                <p>✗ Often over-complicated and expensive</p>
              </div>
            </div>

            {/* Later */}
            <div className="p-5 bg-neutral-900 border border-neutral-800 rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-neutral-100">Later Pattern</h4>
                <span className="text-[10px] bg-neutral-800 px-2 py-0.5 rounded text-neutral-300">Visual Grid First</span>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Prioritizes visual planning for Instagram: media library bucket where you drag photos straight onto an interactive 3x3 Instagram grid to preview the aesthetic before scheduling.
              </p>
              <div className="text-[11px] text-neutral-300 space-y-1 pt-2 border-t border-neutral-800">
                <p>✓ Automated first comment for hashtags</p>
                <p>✓ Visual aesthetic curation</p>
                <p>✓ Link-in-bio page sync</p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-neutral-900 border border-neutral-800 rounded-xl">
            <h4 className="text-xs font-semibold text-neutral-200 mb-1">Our OmniPost Synthesis for You:</h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              For a small team with limited manpower, we combined the best of all three: Buffer's fast queue + Later's automated first-comment hashtags & live feed preview + smart AI platform tailoring so 1 person does the work of 4 platform managers.
            </p>
          </div>
        </div>
      )}

      {activeTab === 'apis' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Meta Graph API */}
            <div className="p-5 bg-neutral-900 border border-neutral-800 rounded-xl space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-rose-400">Meta Graph API (Instagram & FB)</span>
                <span className="text-[10px] text-neutral-500 font-sans">Two-Step Container</span>
              </div>
              <p className="text-neutral-400 font-sans text-xs">
                Instagram does not allow direct text-only posts and requires a 2-step media container process:
              </p>
              <div className="bg-neutral-950 p-3 rounded border border-neutral-800 space-y-1 text-[11px] text-neutral-300">
                <p className="text-amber-400">// Step 1: Create media container</p>
                <p>POST /v19.0/{'{ig-user-id}'}/media</p>
                <p className="text-neutral-500">?image_url=https://cdn...&caption=...</p>
                <p className="text-emerald-400 mt-2">// Step 2: Publish container</p>
                <p>POST /v19.0/{'{ig-user-id}'}/media_publish</p>
                <p className="text-neutral-500">?creation_id={'{container_id}'}</p>
              </div>
              <p className="text-[11px] text-neutral-400 font-sans">
                <strong>Requirement:</strong> Needs Instagram Business or Creator Account connected to a Facebook Page.
              </p>
            </div>

            {/* X (Twitter) API */}
            <div className="p-5 bg-neutral-900 border border-neutral-800 rounded-xl space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sky-400">X (Twitter) API v2</span>
                <span className="text-[10px] text-neutral-500 font-sans">OAuth 2.0 PKCE</span>
              </div>
              <p className="text-neutral-400 font-sans text-xs">
                Twitter requires OAuth 2.0 with User Context tokens (`tweet.write`, `tweet.read`, `offline.access`):
              </p>
              <div className="bg-neutral-950 p-3 rounded border border-neutral-800 space-y-1 text-[11px] text-neutral-300">
                <p className="text-emerald-400">// Send Tweet payload</p>
                <p>POST /2/tweets</p>
                <p className="text-neutral-400">{JSON.stringify({ text: "Hello world!", media: { media_ids: ["123"] } }, null, 2)}</p>
              </div>
              <p className="text-[11px] text-neutral-400 font-sans">
                <strong>Limit:</strong> 280 characters. Free tier allows 1,500 tweets/month; Basic tier allows 50,000.
              </p>
            </div>

            {/* LinkedIn API */}
            <div className="p-5 bg-neutral-900 border border-neutral-800 rounded-xl space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-indigo-400">LinkedIn Community API</span>
                <span className="text-[10px] text-neutral-500 font-sans">UGC Share API</span>
              </div>
              <p className="text-neutral-400 font-sans text-xs">
                Supports posts to both Personal Profiles (`w_member_social`) and Company Pages (`w_organization_social`):
              </p>
              <div className="bg-neutral-950 p-3 rounded border border-neutral-800 space-y-1 text-[11px] text-neutral-300">
                <p>POST /v2/ugcPosts</p>
                <p className="text-neutral-500">author: "urn:li:organization:12345"</p>
                <p className="text-neutral-500">shareMediaCategory: "ARTICLE" | "IMAGE"</p>
              </div>
            </div>

            {/* Token Refreshing & Storage */}
            <div className="p-5 bg-neutral-900 border border-neutral-800 rounded-xl space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-amber-400">Token Lifecycle & Secrets</span>
                <ShieldCheck className="w-4 h-4 text-amber-400" />
              </div>
              <p className="text-neutral-400 leading-relaxed">
                OAuth access tokens expire:
              </p>
              <ul className="list-disc pl-4 space-y-1 text-neutral-300 text-[11px]">
                <li><strong>Meta:</strong> Short-lived tokens expire in 1-2 hours; exchange for 60-day Long-Lived User Tokens.</li>
                <li><strong>X:</strong> Access tokens expire in 2 hours; use Refresh Token to rotate automatically.</li>
                <li><strong>LinkedIn:</strong> Access tokens last 60 days.</li>
              </ul>
              <p className="text-[10px] text-neutral-500">
                Store encrypted tokens in your database. Decrypt only in the isolated background worker.
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'backend' && (
        <div className="space-y-4">
          <div className="p-5 bg-neutral-900 border border-neutral-800 rounded-xl space-y-4">
            <h4 className="text-sm font-semibold text-neutral-100 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-emerald-400" />
              <span>How To Ensure Posts Dispatch Exactly At That Moment</span>
            </h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              In a browser applet, a local `setInterval` can trigger when you are viewing the page. But for real automated scheduling where you close your laptop and sleep, a server-side queue architecture is mandatory:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs pt-2">
              <div className="p-3 bg-neutral-950 rounded-lg border border-neutral-800 space-y-1">
                <span className="text-[10px] font-mono text-indigo-400">01. INGESTION</span>
                <p className="font-semibold text-neutral-200">User Schedules Post</p>
                <p className="text-[11px] text-neutral-400">
                  Composer writes post record to DB with `status: 'scheduled'` and `scheduled_at: '2026-10-04T10:00:00Z'`.
                </p>
              </div>

              <div className="p-3 bg-neutral-950 rounded-lg border border-neutral-800 space-y-1">
                <span className="text-[10px] font-mono text-indigo-400">02. QUEUE SCHEDULER</span>
                <p className="font-semibold text-neutral-200">Google Cloud Tasks / Redis</p>
                <p className="text-[11px] text-neutral-400">
                  Enqueues a job scheduled for that exact timestamp (`scheduleTime: timestamp`). Zero CPU spent polling!
                </p>
              </div>

              <div className="p-3 bg-neutral-950 rounded-lg border border-neutral-800 space-y-1">
                <span className="text-[10px] font-mono text-indigo-400">03. WORKER DISPATCH</span>
                <p className="font-semibold text-neutral-200">Execution Worker</p>
                <p className="text-[11px] text-neutral-400">
                  At the exact second, the task wakes up the worker: dispatches HTTP requests to Meta, X, and LinkedIn.
                </p>
              </div>

              <div className="p-3 bg-neutral-950 rounded-lg border border-neutral-800 space-y-1">
                <span className="text-[10px] font-mono text-indigo-400">04. RECEIPT & RETRIES</span>
                <p className="font-semibold text-neutral-200">Delivery Receipts</p>
                <p className="text-[11px] text-neutral-400">
                  Logs HTTP 200 / error code, updates post to `published`, and triggers exponential backoff if rate-limited.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'production' && (
        <div className="p-5 bg-neutral-900 border border-neutral-800 rounded-xl space-y-4">
          <h4 className="text-sm font-semibold text-neutral-100">
            Next Steps to Hook Up Live Credentials
          </h4>
          <div className="space-y-3 text-xs text-neutral-300">
            <div className="flex items-start gap-2.5">
              <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 font-mono text-xs font-bold">1</span>
              <div>
                <p className="font-semibold text-neutral-100">Register Developer Apps</p>
                <p className="text-neutral-400 text-[11px]">
                  Create an app on <strong>developers.facebook.com</strong> (for Meta Graph API) and <strong>developer.x.com</strong> (for Twitter API v2). Request the "Content Publishing" permissions.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 font-mono text-xs font-bold">2</span>
              <div>
                <p className="font-semibold text-neutral-100">Set Up OAuth Redirect Callback</p>
                <p className="text-neutral-400 text-[11px]">
                  When users click "Connect", redirect them to Facebook / Twitter login. Receive the auth code and exchange it for the user access token.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 font-mono text-xs font-bold">3</span>
              <div>
                <p className="font-semibold text-neutral-100">Deploy Serverless Task Dispatcher</p>
                <p className="text-neutral-400 text-[11px]">
                  Deploy an Express / Cloud Function endpoint with Google Cloud Tasks or BullMQ. The OmniPost front-end you are currently running is already built to consume this exact schema!
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
