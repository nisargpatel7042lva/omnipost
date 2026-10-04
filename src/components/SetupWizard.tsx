import React, { useState } from 'react';
import { FreeTierCredentials } from '../types/social';
import { 
  CheckCircle2, ExternalLink, ShieldCheck, 
  MessageSquare, Sparkles, AlertCircle, Key, RefreshCw,
  ArrowRight, Check, HelpCircle, ChevronRight, Lock
} from 'lucide-react';

interface SetupWizardProps {
  credentials: FreeTierCredentials;
  onUpdateCredentials: (newCreds: FreeTierCredentials) => void;
  onTestConnection: (platform: string) => Promise<void>;
  testStatus: Record<string, { loading: boolean; success?: boolean; message?: string }>;
}

export const SetupWizard: React.FC<SetupWizardProps> = ({
  credentials,
  onUpdateCredentials,
  onTestConnection,
  testStatus,
}) => {
  const [activeStep, setActiveStep] = useState<number>(1);

  const updateField = (field: keyof FreeTierCredentials, value: any) => {
    onUpdateCredentials({
      ...credentials,
      [field]: value,
    });
  };

  // Calculate setup progress
  const hasWhatsApp = Boolean(credentials.whatsAppPhoneNumberId && credentials.metaAccessToken);
  const hasMeta = Boolean(credentials.metaAccessToken && (credentials.metaInstagramUserId || credentials.metaFacebookPageId));
  const hasLinkedIn = Boolean(credentials.linkedInAccessToken);
  const hasTwitter = Boolean(credentials.twitterBearerToken);

  const completedCount = [hasWhatsApp, hasMeta, hasLinkedIn, hasTwitter].filter(Boolean).length;
  const progressPercent = Math.round((completedCount / 4) * 100);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Friendly Welcome & Progress Hero */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>100% Free Tiers Only · Zero Credit Card Required</span>
            </div>
            <h2 className="text-xl font-bold text-neutral-100">
              Interactive Free Setup Wizard
            </h2>
            <p className="text-xs text-neutral-400 mt-1 max-w-xl">
              Follow this step-by-step checklist to connect your free accounts. Once connected, your posts and WhatsApp messages will schedule and dispatch automatically!
            </p>
          </div>

          {/* Progress Circle & Status */}
          <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 flex items-center gap-4 shrink-0">
            <div>
              <div className="text-xs text-neutral-400 font-medium">Setup Progress</div>
              <div className="text-lg font-bold text-neutral-100 font-mono tabular-nums">
                {completedCount} of 4 Ready
              </div>
            </div>
            <div className="w-12 h-12 rounded-full border-4 border-neutral-800 flex items-center justify-center font-mono text-xs font-bold text-emerald-400 relative">
              <span>{progressPercent}%</span>
            </div>
          </div>
        </div>

        {/* Step Tabs Navigation */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-neutral-800">
          <button
            onClick={() => setActiveStep(1)}
            className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
              activeStep === 1
                ? 'bg-emerald-600/10 border-emerald-500 text-neutral-100 shadow-sm'
                : 'bg-neutral-950 border-neutral-800/80 text-neutral-400 hover:border-neutral-700'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold">Step 1</span>
              {hasWhatsApp && <Check className="w-3.5 h-3.5 text-emerald-400" />}
            </div>
            <div className="text-xs font-semibold mt-1">WhatsApp</div>
            <div className="text-[10px] text-neutral-500 truncate">1,000 Free msgs/mo</div>
          </button>

          <button
            onClick={() => setActiveStep(2)}
            className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
              activeStep === 2
                ? 'bg-indigo-600/10 border-indigo-500 text-neutral-100 shadow-sm'
                : 'bg-neutral-950 border-neutral-800/80 text-neutral-400 hover:border-neutral-700'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase text-indigo-400 font-bold">Step 2</span>
              {hasMeta && <Check className="w-3.5 h-3.5 text-emerald-400" />}
            </div>
            <div className="text-xs font-semibold mt-1">Instagram & FB</div>
            <div className="text-[10px] text-neutral-500 truncate">Meta Graph API</div>
          </button>

          <button
            onClick={() => setActiveStep(3)}
            className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
              activeStep === 3
                ? 'bg-sky-600/10 border-sky-500 text-neutral-100 shadow-sm'
                : 'bg-neutral-950 border-neutral-800/80 text-neutral-400 hover:border-neutral-700'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase text-sky-400 font-bold">Step 3</span>
              {hasLinkedIn && <Check className="w-3.5 h-3.5 text-emerald-400" />}
            </div>
            <div className="text-xs font-semibold mt-1">LinkedIn</div>
            <div className="text-[10px] text-neutral-500 truncate">Free Dev Token</div>
          </button>

          <button
            onClick={() => setActiveStep(4)}
            className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
              activeStep === 4
                ? 'bg-neutral-800 border-neutral-600 text-neutral-100 shadow-sm'
                : 'bg-neutral-950 border-neutral-800/80 text-neutral-400 hover:border-neutral-700'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase text-neutral-400 font-bold">Step 4</span>
              {hasTwitter && <Check className="w-3.5 h-3.5 text-emerald-400" />}
            </div>
            <div className="text-xs font-semibold mt-1">X (Twitter)</div>
            <div className="text-[10px] text-neutral-500 truncate">Free Tier</div>
          </button>
        </div>
      </div>

      {/* STEP 1: WHATSAPP */}
      {activeStep === 1 && (
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="flex items-start justify-between border-b border-neutral-800 pb-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 font-semibold uppercase">
                <span>Step 1 of 4</span>
                <span aria-hidden="true">·</span>
                <span>WhatsApp Automated Messaging</span>
              </div>
              <h3 className="text-lg font-bold text-neutral-100 mt-1">
                Automate WhatsApp Messages (Meta Cloud API Free Tier)
              </h3>
              <p className="text-xs text-neutral-400 mt-1">
                Meta officially provides <strong>1,000 free service conversation threads every month</strong> for automated messaging via their Cloud API.
              </p>
            </div>

            <a
              href="https://developers.facebook.com/apps/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 shadow-sm shadow-emerald-600/30 shrink-0"
            >
              <span>Open Meta for Developers</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Guided 3-Action Substeps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-3.5 bg-neutral-950 rounded-xl border border-neutral-800 space-y-1.5 text-xs">
              <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center font-mono">1</div>
              <p className="font-semibold text-neutral-200">Create Meta App</p>
              <p className="text-neutral-400 text-[11px] leading-relaxed">
                Log in to developers.facebook.com &gt; My Apps &gt; Create App &gt; Select "Other" &gt; "Business".
              </p>
            </div>

            <div className="p-3.5 bg-neutral-950 rounded-xl border border-neutral-800 space-y-1.5 text-xs">
              <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center font-mono">2</div>
              <p className="font-semibold text-neutral-200">Add WhatsApp Product</p>
              <p className="text-neutral-400 text-[11px] leading-relaxed">
                Click "Set up WhatsApp". Meta immediately shows a free test phone number and temporary token.
              </p>
            </div>

            <div className="p-3.5 bg-neutral-950 rounded-xl border border-neutral-800 space-y-1.5 text-xs">
              <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center font-mono">3</div>
              <p className="font-semibold text-neutral-200">Paste & Test</p>
              <p className="text-neutral-400 text-[11px] leading-relaxed">
                Copy the Phone Number ID & Token into the fields below and click "Test & Save".
              </p>
            </div>
          </div>

          {/* Form Inputs */}
          <div className="space-y-4 pt-2">
            <div>
              <label className="block text-xs font-semibold text-neutral-200 mb-1">
                WhatsApp Phone Number ID
              </label>
              <input
                type="text"
                value={credentials.whatsAppPhoneNumberId || ''}
                onChange={(e) => updateField('whatsAppPhoneNumberId', e.target.value)}
                placeholder="e.g. 102938475829102"
                className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 font-mono placeholder-neutral-500 focus:outline-none focus:border-emerald-500 transition-colors"
              />
              <p className="text-[11px] text-neutral-500 mt-1">
                Shown under "Step 1: Select phone numbers" on Meta's WhatsApp API Setup screen.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-200 mb-1">
                Meta User Access Token
              </label>
              <input
                type="password"
                value={credentials.metaAccessToken || ''}
                onChange={(e) => updateField('metaAccessToken', e.target.value)}
                placeholder="EAAG... (Temporary or Permanent System User Token)"
                className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 font-mono placeholder-neutral-500 focus:outline-none focus:border-emerald-500 transition-colors"
              />
              <p className="text-[11px] text-neutral-500 mt-1">
                This token works for both WhatsApp Cloud API and Instagram/Facebook publishing!
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-200 mb-1">
                Default Recipient Phone Number (Your test phone or customer number)
              </label>
              <input
                type="text"
                value={credentials.whatsAppRecipientPhone || ''}
                onChange={(e) => updateField('whatsAppRecipientPhone', e.target.value)}
                placeholder="+1 (555) 234-5678 (include country code)"
                className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 font-mono placeholder-neutral-500 focus:outline-none focus:border-emerald-500 transition-colors"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => onTestConnection('whatsapp')}
                disabled={testStatus.whatsapp?.loading || !credentials.metaAccessToken}
                className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-xl text-xs font-semibold transition-all shadow-sm shadow-emerald-600/30 cursor-pointer flex items-center gap-2"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${testStatus.whatsapp?.loading ? 'animate-spin' : ''}`} />
                <span>Test Connection Live</span>
              </button>

              {testStatus.whatsapp?.message && (
                <div className={`text-xs font-medium px-3 py-1.5 rounded-lg border flex items-center gap-1.5 ${
                  testStatus.whatsapp.success 
                    ? 'bg-emerald-950/60 text-emerald-400 border-emerald-800' 
                    : 'bg-rose-950/60 text-rose-400 border-rose-800'
                }`}>
                  {testStatus.whatsapp.success && <CheckCircle2 className="w-3.5 h-3.5" />}
                  <span>{testStatus.whatsapp.message}</span>
                </div>
              )}
            </div>
          </div>

          {/* Zero-Account Alternative Callout */}
          <div className="p-4 bg-neutral-950 rounded-xl border border-neutral-800 space-y-1 text-xs">
            <h4 className="font-semibold text-neutral-200 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Zero-Setup Fallback: WhatsApp Direct Web Sender</span>
            </h4>
            <p className="text-neutral-400 text-[11px] leading-relaxed">
              If you don't want to create a Meta developer account today, you can still automate! When you schedule WhatsApp posts, OmniPost will generate pre-formatted 1-click links that open WhatsApp Web or your phone with the full message and attachments ready to broadcast to groups.
            </p>
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={() => setActiveStep(2)}
              className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-100 rounded-xl text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <span>Next: Instagram & Facebook Setup</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: INSTAGRAM & FACEBOOK */}
      {activeStep === 2 && (
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="flex items-start justify-between border-b border-neutral-800 pb-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-indigo-400 font-semibold uppercase">
                <span>Step 2 of 4</span>
                <span aria-hidden="true">·</span>
                <span>Instagram & Facebook Pages</span>
              </div>
              <h3 className="text-lg font-bold text-neutral-100 mt-1">
                Connect Instagram & Facebook (Free Graph API)
              </h3>
              <p className="text-xs text-neutral-400 mt-1">
                Standard access allows up to 25 posts/day per account for completely free publishing.
              </p>
            </div>

            <a
              href="https://developers.facebook.com/tools/explorer/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 shadow-sm shadow-indigo-600/30 shrink-0"
            >
              <span>Open Graph API Explorer</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Steps */}
          <div className="p-4 bg-neutral-950 rounded-xl border border-neutral-800 space-y-2 text-xs text-neutral-300">
            <p className="font-semibold text-neutral-100">Simple 3-step setup:</p>
            <ol className="list-decimal pl-4 space-y-1.5 text-neutral-400 text-[11px]">
              <li>Switch your Instagram account to a free <strong>Professional / Creator</strong> profile.</li>
              <li>Link your Instagram profile to any Facebook Page you manage.</li>
              <li>In Meta Graph API Explorer, select permissions <code>instagram_content_publish</code> and <code>pages_manage_posts</code>, then click <strong>Generate Access Token</strong>.</li>
            </ol>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-200 mb-1">
                Meta Token (shared with WhatsApp token above if generated together)
              </label>
              <input
                type="password"
                value={credentials.metaAccessToken || ''}
                onChange={(e) => updateField('metaAccessToken', e.target.value)}
                placeholder="EAAG..."
                className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 font-mono placeholder-neutral-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-neutral-200 mb-1">
                  Instagram Professional Account ID
                </label>
                <input
                  type="text"
                  value={credentials.metaInstagramUserId || ''}
                  onChange={(e) => updateField('metaInstagramUserId', e.target.value)}
                  placeholder="e.g. 17841405822381923"
                  className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 font-mono focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-200 mb-1">
                  Facebook Page ID
                </label>
                <input
                  type="text"
                  value={credentials.metaFacebookPageId || ''}
                  onChange={(e) => updateField('metaFacebookPageId', e.target.value)}
                  placeholder="e.g. 102938475829102"
                  className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 font-mono focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => onTestConnection('instagram')}
                disabled={testStatus.instagram?.loading || !credentials.metaAccessToken}
                className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer flex items-center gap-2"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${testStatus.instagram?.loading ? 'animate-spin' : ''}`} />
                <span>Verify Meta Token</span>
              </button>

              {testStatus.instagram?.message && (
                <div className={`text-xs font-medium px-3 py-1.5 rounded-lg border ${
                  testStatus.instagram.success 
                    ? 'bg-emerald-950/60 text-emerald-400 border-emerald-800' 
                    : 'bg-rose-950/60 text-rose-400 border-rose-800'
                }`}>
                  {testStatus.instagram.message}
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-between pt-2">
            <button
              onClick={() => setActiveStep(1)}
              className="px-4 py-2 text-neutral-400 hover:text-neutral-200 text-xs font-medium cursor-pointer"
            >
              Back to WhatsApp
            </button>
            <button
              onClick={() => setActiveStep(3)}
              className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-100 rounded-xl text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <span>Next: LinkedIn Setup</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: LINKEDIN */}
      {activeStep === 3 && (
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="flex items-start justify-between border-b border-neutral-800 pb-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-sky-400 font-semibold uppercase">
                <span>Step 3 of 4</span>
                <span aria-hidden="true">·</span>
                <span>LinkedIn Profile & Company Pages</span>
              </div>
              <h3 className="text-lg font-bold text-neutral-100 mt-1">
                Connect LinkedIn (100% Free Developer Token)
              </h3>
              <p className="text-xs text-neutral-400 mt-1">
                LinkedIn Developer Platform lets you publish updates to your personal profile or company page for free.
              </p>
            </div>

            <a
              href="https://www.linkedin.com/developers/apps"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 shadow-sm shadow-sky-600/30 shrink-0"
            >
              <span>Open LinkedIn Developers</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-200 mb-1">
                LinkedIn Access Token
              </label>
              <input
                type="password"
                value={credentials.linkedInAccessToken || ''}
                onChange={(e) => updateField('linkedInAccessToken', e.target.value)}
                placeholder="AQV..."
                className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 font-mono placeholder-neutral-500 focus:outline-none focus:border-sky-500"
              />
              <p className="text-[11px] text-neutral-500 mt-1">
                Generated under your app's "Auth" tab using OAuth 2.0 with scope <code>w_member_social</code>.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-200 mb-1">
                Author URN (Optional - defaults to authenticated user profile)
              </label>
              <input
                type="text"
                value={credentials.linkedInAuthorUrn || ''}
                onChange={(e) => updateField('linkedInAuthorUrn', e.target.value)}
                placeholder="urn:li:person:YOUR_ID or urn:li:organization:COMPANY_ID"
                className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 font-mono focus:outline-none focus:border-sky-500"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => onTestConnection('linkedin')}
                disabled={testStatus.linkedin?.loading || !credentials.linkedInAccessToken}
                className="px-4 py-2.5 bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer flex items-center gap-2"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${testStatus.linkedin?.loading ? 'animate-spin' : ''}`} />
                <span>Verify LinkedIn Token</span>
              </button>

              {testStatus.linkedin?.message && (
                <div className={`text-xs font-medium px-3 py-1.5 rounded-lg border ${
                  testStatus.linkedin.success 
                    ? 'bg-emerald-950/60 text-emerald-400 border-emerald-800' 
                    : 'bg-rose-950/60 text-rose-400 border-rose-800'
                }`}>
                  {testStatus.linkedin.message}
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-between pt-2">
            <button
              onClick={() => setActiveStep(2)}
              className="px-4 py-2 text-neutral-400 hover:text-neutral-200 text-xs font-medium cursor-pointer"
            >
              Back to Instagram
            </button>
            <button
              onClick={() => setActiveStep(4)}
              className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-100 rounded-xl text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <span>Next: X (Twitter) Setup</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: X / TWITTER */}
      {activeStep === 4 && (
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="flex items-start justify-between border-b border-neutral-800 pb-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-neutral-400 font-semibold uppercase">
                <span>Step 4 of 4</span>
                <span aria-hidden="true">·</span>
                <span>X / Twitter Free Tier</span>
              </div>
              <h3 className="text-lg font-bold text-neutral-100 mt-1">
                Connect X / Twitter (Free Developer Access)
              </h3>
              <p className="text-xs text-neutral-400 mt-1">
                The X API v2 Free plan includes write-only access to post up to 1,500 tweets per month without paying.
              </p>
            </div>

            <a
              href="https://developer.x.com/en/portal/dashboard"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-white rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 border border-neutral-700 shrink-0"
            >
              <span>Open X Developer Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-200 mb-1">
                X / Twitter Bearer Token
              </label>
              <input
                type="password"
                value={credentials.twitterBearerToken || ''}
                onChange={(e) => updateField('twitterBearerToken', e.target.value)}
                placeholder="AAAAAAAAAAAAAAAAAAAAA..."
                className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 font-mono placeholder-neutral-500 focus:outline-none focus:border-neutral-500"
              />
              <p className="text-[11px] text-neutral-500 mt-1">
                Located under your Project &gt; Keys and Tokens &gt; Bearer Token.
              </p>
            </div>
          </div>

          <div className="flex justify-between pt-2">
            <button
              onClick={() => setActiveStep(3)}
              className="px-4 py-2 text-neutral-400 hover:text-neutral-200 text-xs font-medium cursor-pointer"
            >
              Back to LinkedIn
            </button>
            <div className="inline-flex items-center gap-2 text-xs text-emerald-400 font-medium">
              <CheckCircle2 className="w-4 h-4" />
              <span>You're all set! Everything saves automatically.</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
