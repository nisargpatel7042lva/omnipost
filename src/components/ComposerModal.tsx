import React, { useState } from 'react';
import { 
  SocialPlatform, SocialPost, SocialAccount, PlatformCustomization 
} from '../types/social';
import { PLATFORM_CONFIGS, SAMPLE_PRESET_IMAGES, BEST_TIME_RECOMMENDATIONS } from '../data/mockData';
import { PlatformPreview } from './PlatformPreview';
import { generateTailoredCaption, AIGenerateOptions } from '../lib/gemini';
import { 
  X, Calendar, Clock, Sparkles, Image, Check, 
  Trash2, Upload, Send, Sliders, ChevronDown
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ComposerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSavePost: (post: SocialPost, publishImmediately?: boolean) => void;
  initialPost?: SocialPost | null;
  accounts: SocialAccount[];
}

export const ComposerModal: React.FC<ComposerModalProps> = ({
  isOpen,
  onClose,
  onSavePost,
  initialPost,
  accounts,
}) => {
  if (!isOpen) return null;

  const [title, setTitle] = useState(initialPost?.title || '');
  const [masterCaption, setMasterCaption] = useState(initialPost?.masterCaption || '');
  const [selectedPlatforms, setSelectedPlatforms] = useState<SocialPlatform[]>(
    initialPost?.targetPlatforms || ['whatsapp', 'instagram', 'twitter', 'linkedin', 'facebook']
  );
  const [customizations, setCustomizations] = useState<Partial<Record<SocialPlatform, PlatformCustomization>>>(
    initialPost?.customizations || {}
  );
  const [mediaUrls, setMediaUrls] = useState<string[]>(initialPost?.mediaUrls || []);
  const [activeTab, setActiveTab] = useState<SocialPlatform | 'master'>('master');
  const [previewPlatform, setPreviewPlatform] = useState<SocialPlatform>('instagram');

  // Scheduling state
  const [scheduleMode, setScheduleMode] = useState<'queue' | 'custom' | 'now'>('queue');
  const [scheduledDate, setScheduledDate] = useState(() => {
    if (initialPost?.scheduledAt) {
      const d = new Date(initialPost.scheduledAt);
      return d.toISOString().slice(0, 10);
    }
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().slice(0, 10);
  });
  const [scheduledTime, setScheduledTime] = useState(() => {
    if (initialPost?.scheduledAt) {
      const d = new Date(initialPost.scheduledAt);
      return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    }
    return '10:00';
  });

  // AI Assistant states
  const [isAILoading, setIsAILoading] = useState(false);
  const [showAIOptions, setShowAIOptions] = useState(false);
  const [aiTone, setAiTone] = useState<AIGenerateOptions['tone']>('professional');
  const [aiHashtags, setAiHashtags] = useState(true);

  // Quick media selector dropdown
  const [showPresetPicker, setShowPresetPicker] = useState(false);

  // Toggle platform selection
  const handleTogglePlatform = (platform: SocialPlatform) => {
    if (selectedPlatforms.includes(platform)) {
      if (selectedPlatforms.length === 1) return; // Keep at least one
      setSelectedPlatforms(selectedPlatforms.filter((p) => p !== platform));
      if (previewPlatform === platform) {
        const remaining = selectedPlatforms.filter((p) => p !== platform);
        if (remaining.length) setPreviewPlatform(remaining[0]);
      }
    } else {
      setSelectedPlatforms([...selectedPlatforms, platform]);
      setPreviewPlatform(platform);
    }
  };

  // Platform customization helper
  const handleUpdateCustomization = (
    platform: SocialPlatform, 
    field: keyof PlatformCustomization, 
    value: any
  ) => {
    setCustomizations((prev) => ({
      ...prev,
      [platform]: {
        ...prev[platform],
        enabled: true,
        [field]: value,
      },
    }));
  };

  // Local file upload handling
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const file = files[0];
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setMediaUrls((prev) => [...prev, reader.result as string]);
      }
    };
    reader.readAsDataURL(file);
  };

  // Run AI enhancement
  const handleGenerateAI = async () => {
    if (!masterCaption.trim()) return;
    setIsAILoading(true);
    try {
      const targetPlat = activeTab !== 'master' ? activeTab : previewPlatform;
      const result = await generateTailoredCaption(masterCaption, {
        platform: targetPlat,
        tone: aiTone,
        includeHashtags: aiHashtags,
        includeCallToAction: true,
      });

      if (activeTab === 'master') {
        setMasterCaption(result.caption);
      } else {
        handleUpdateCustomization(activeTab, 'caption', result.caption);
        if (activeTab === 'instagram' && result.firstComment) {
          handleUpdateCustomization('instagram', 'firstComment', result.firstComment);
        }
      }
      setShowAIOptions(false);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAILoading(false);
    }
  };

  // Build final scheduledAt
  const getCalculatedScheduleTime = (): string => {
    if (scheduleMode === 'now') {
      return new Date().toISOString();
    }
    if (scheduleMode === 'queue') {
      // Default to next slot: tomorrow 9:00 AM
      const d = new Date();
      d.setDate(d.getDate() + 1);
      d.setHours(9, 0, 0, 0);
      return d.toISOString();
    }
    const [hours, minutes] = scheduledTime.split(':').map(Number);
    const dateObj = new Date(scheduledDate);
    dateObj.setHours(hours || 10, minutes || 0, 0, 0);
    return dateObj.toISOString();
  };

  // Handle final submission
  const handleSubmit = (publishImmediately = false) => {
    if (!masterCaption.trim() && activeTab === 'master') return;

    const scheduledAt = publishImmediately ? new Date().toISOString() : getCalculatedScheduleTime();

    const post: SocialPost = {
      id: initialPost?.id || `post-${Date.now()}`,
      title: title.trim() || masterCaption.slice(0, 40) + '...',
      masterCaption,
      mediaUrls,
      mediaType: mediaUrls.length ? 'image' : 'none',
      targetPlatforms: selectedPlatforms,
      customizations,
      scheduledAt,
      status: publishImmediately ? 'publishing' : 'scheduled',
      createdAt: initialPost?.createdAt || new Date().toISOString(),
      tags: ['SocialCampaign'],
    };

    if (publishImmediately) {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.7 },
      });
    }

    onSavePost(post, publishImmediately);
    onClose();
  };

  // Current active caption
  const currentActiveCaption =
    activeTab === 'master'
      ? masterCaption
      : customizations[activeTab]?.caption !== undefined
      ? customizations[activeTab]?.caption || ''
      : masterCaption;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden my-6 flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-800 bg-neutral-950/60">
          <div>
            <h2 className="text-base font-semibold text-neutral-100">
              {initialPost ? 'Edit Scheduled Post' : 'Compose Cross-Platform Post'}
            </h2>
            <div className="flex items-center gap-2 text-xs text-neutral-400 mt-0.5">
              <span>Write once</span>
              <span aria-hidden="true">·</span>
              <span>Customize natively per channel</span>
              <span aria-hidden="true">·</span>
              <span>Auto-dispatch at scheduled time</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-neutral-100 hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body: Two-column layout (Editor on Left, Live Platform Preview on Right) */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-y-auto">
          {/* Left Column: Post Editor */}
          <div className="lg:col-span-7 p-6 border-b lg:border-b-0 lg:border-r border-neutral-800 space-y-5">
            {/* Target Networks Selector */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2">
                1. Target Platforms
              </label>
              <div className="flex flex-wrap gap-2">
                {(['whatsapp', 'instagram', 'twitter', 'linkedin', 'facebook', 'threads', 'pinterest'] as SocialPlatform[]).map(
                  (platform) => {
                    const isSelected = selectedPlatforms.includes(platform);
                    const config = PLATFORM_CONFIGS[platform];
                    return (
                      <button
                        key={platform}
                        type="button"
                        onClick={() => handleTogglePlatform(platform)}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                          isSelected
                            ? `${config.badgeBg} border-current shadow-sm`
                            : 'bg-neutral-950 text-neutral-500 border-neutral-800 hover:border-neutral-700'
                        }`}
                      >
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: isSelected ? config.color : '#52525b' }}
                        />
                        <span>{config.name}</span>
                        {isSelected && <Check className="w-3 h-3 ml-0.5" />}
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            {/* Campaign Title (Internal Note) */}
            <div>
              <label className="block text-xs font-medium text-neutral-300 mb-1">
                Post Title / Campaign Identifier (Internal)
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Q4 Product Launch Announcement #1"
                className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>

            {/* Platform Customization Tabs */}
            <div className="border border-neutral-800 rounded-xl bg-neutral-950/40 p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                <div className="flex items-center gap-1.5 overflow-x-auto">
                  <button
                    type="button"
                    onClick={() => setActiveTab('master')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                      activeTab === 'master'
                        ? 'bg-neutral-800 text-neutral-100 shadow-sm'
                        : 'text-neutral-400 hover:text-neutral-200'
                    }`}
                  >
                    Master Copy
                  </button>

                  {selectedPlatforms.map((plat) => {
                    const hasOverride = !!customizations[plat]?.caption;
                    return (
                      <button
                        key={plat}
                        type="button"
                        onClick={() => {
                          setActiveTab(plat);
                          setPreviewPlatform(plat);
                        }}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors flex items-center gap-1 cursor-pointer ${
                          activeTab === plat
                            ? 'bg-neutral-800 text-neutral-100 shadow-sm'
                            : 'text-neutral-400 hover:text-neutral-200'
                        }`}
                      >
                        <span className="capitalize">{plat}</span>
                        {hasOverride && <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />}
                      </button>
                    );
                  })}
                </div>

                {/* AI Assistant Button */}
                <button
                  type="button"
                  onClick={() => setShowAIOptions(!showAIOptions)}
                  className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 rounded-lg transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  <span>AI Refine</span>
                </button>
              </div>

              {/* AI Assistant Drawer */}
              {showAIOptions && (
                <div className="p-3 bg-neutral-900 border border-neutral-800 rounded-lg space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-neutral-200 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                      Optimize Caption for {activeTab === 'master' ? 'All Platforms' : activeTab.toUpperCase()}
                    </span>
                    <button
                      onClick={() => setShowAIOptions(false)}
                      className="text-neutral-500 hover:text-neutral-300"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    {(['professional', 'punchy', 'engaging', 'storytelling'] as AIGenerateOptions['tone'][]).map(
                      (tone) => (
                        <button
                          key={tone}
                          type="button"
                          onClick={() => setAiTone(tone)}
                          className={`px-2 py-1 text-[11px] rounded border capitalize text-center transition-colors cursor-pointer ${
                            aiTone === tone
                              ? 'bg-indigo-600/20 text-indigo-300 border-indigo-500/50'
                              : 'bg-neutral-950 text-neutral-400 border-neutral-800 hover:border-neutral-700'
                          }`}
                        >
                          {tone}
                        </button>
                      )
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <label className="flex items-center gap-1.5 text-[11px] text-neutral-400 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={aiHashtags}
                        onChange={(e) => setAiHashtags(e.target.checked)}
                        className="rounded border-neutral-700 text-indigo-600 focus:ring-0"
                      />
                      <span>Generate tailored hashtags</span>
                    </label>

                    <button
                      type="button"
                      disabled={isAILoading || !masterCaption.trim()}
                      onClick={handleGenerateAI}
                      className="px-3 py-1 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded text-xs font-medium transition-colors cursor-pointer flex items-center gap-1"
                    >
                      {isAILoading ? (
                        <>
                          <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Adapting...</span>
                        </>
                      ) : (
                        <span>Apply Adaptation</span>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Text Area */}
              <div>
                <textarea
                  rows={5}
                  value={currentActiveCaption}
                  onChange={(e) => {
                    const text = e.target.value;
                    if (activeTab === 'master') {
                      setMasterCaption(text);
                    } else {
                      handleUpdateCustomization(activeTab, 'caption', text);
                    }
                  }}
                  placeholder={
                    activeTab === 'master'
                      ? 'Write your core message here. Use bullet points, line breaks, or links...'
                      : `Customize specific caption for ${PLATFORM_CONFIGS[activeTab].name}...`
                  }
                  className="w-full p-3 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-indigo-500 transition-colors resize-none leading-relaxed"
                />

                {/* Character Counter & Warnings */}
                <div className="flex items-center justify-between text-[11px] text-neutral-400 mt-1">
                  <div>
                    {activeTab !== 'master' ? (
                      <span className="font-mono tabular-nums">
                        {currentActiveCaption.length} / {PLATFORM_CONFIGS[activeTab].charLimit} characters
                      </span>
                    ) : (
                      <div className="flex items-center gap-3">
                        {selectedPlatforms.map((p) => {
                          const limit = PLATFORM_CONFIGS[p].charLimit;
                          const isOver = masterCaption.length > limit;
                          return (
                            <span
                              key={p}
                              className={`font-mono tabular-nums ${
                                isOver ? 'text-rose-400 font-semibold' : 'text-neutral-400'
                              }`}
                            >
                              {p.slice(0, 2).toUpperCase()}: {masterCaption.length}/{limit}
                            </span>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {activeTab !== 'master' && (
                    <button
                      type="button"
                      onClick={() => handleUpdateCustomization(activeTab, 'caption', masterCaption)}
                      className="text-neutral-500 hover:text-neutral-300 text-[10px] underline"
                    >
                      Reset to Master Copy
                    </button>
                  )}
                </div>
              </div>

              {/* Special Platform Extras (e.g. WhatsApp Recipient Phone) */}
              {activeTab === 'whatsapp' && (
                <div className="pt-2 border-t border-neutral-800/80 space-y-2">
                  <div>
                    <label className="block text-xs font-medium text-emerald-400 mb-1">
                      WhatsApp Recipient Phone Number or Broadcast List
                    </label>
                    <input
                      type="text"
                      value={customizations.whatsapp?.whatsAppPhone || ''}
                      onChange={(e) => handleUpdateCustomization('whatsapp', 'whatsAppPhone', e.target.value)}
                      placeholder="+1 (555) 234-5678 (include country code)"
                      className="w-full px-3 py-1.5 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-emerald-500"
                    />
                    <p className="text-[10px] text-neutral-400 mt-1">
                      Target customer, team member, or broadcast list. Meta Cloud API gives 1,000 free service conversations per month.
                    </p>
                  </div>
                </div>
              )}

              {/* Special Platform Extras (e.g. Instagram First Comment) */}
              {activeTab === 'instagram' && (
                <div className="pt-2 border-t border-neutral-800/80">
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Instagram Automated First Comment (Hashtags)
                  </label>
                  <input
                    type="text"
                    value={customizations.instagram?.firstComment || ''}
                    onChange={(e) => handleUpdateCustomization('instagram', 'firstComment', e.target.value)}
                    placeholder="#marketing #socialmediamanager #automation #productivity"
                    className="w-full px-3 py-1.5 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-indigo-500"
                  />
                  <p className="text-[10px] text-neutral-500 mt-0.5">
                    Keeping hashtags in the first comment maintains a clean caption while maximizing discovery.
                  </p>
                </div>
              )}
            </div>

            {/* Media Manager */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  2. Media Attachments
                </label>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setShowPresetPicker(!showPresetPicker)}
                    className="flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300 cursor-pointer"
                  >
                    <span>Use Sample Preset Image</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>

                  {/* Preset Dropdown */}
                  {showPresetPicker && (
                    <div className="absolute right-0 top-full mt-1 w-64 bg-neutral-950 border border-neutral-800 rounded-xl p-2 shadow-xl z-20 space-y-1">
                      {SAMPLE_PRESET_IMAGES.map((img) => (
                        <button
                          key={img.id}
                          type="button"
                          onClick={() => {
                            setMediaUrls((prev) => [...prev, img.url]);
                            setShowPresetPicker(false);
                          }}
                          className="w-full flex items-center gap-2 p-1.5 hover:bg-neutral-800 rounded-lg text-left text-xs transition-colors cursor-pointer"
                        >
                          <img
                            src={img.url}
                            alt={img.title}
                            referrerPolicy="no-referrer"
                            className="w-8 h-8 rounded object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="font-medium text-neutral-200 truncate">{img.title}</p>
                            <p className="text-[10px] text-neutral-500">{img.category}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Media Preview Grid */}
              <div className="flex flex-wrap gap-2.5 items-center">
                {mediaUrls.map((url, index) => (
                  <div
                    key={index}
                    className="relative w-20 h-20 rounded-lg overflow-hidden border border-neutral-800 bg-neutral-950 group"
                  >
                    <img
                      src={url}
                      alt={`Attached media ${index + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setMediaUrls(mediaUrls.filter((_, i) => i !== index))}
                      className="absolute top-1 right-1 p-1 bg-black/70 hover:bg-rose-600 rounded text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}

                {/* Upload Button */}
                <label className="w-20 h-20 rounded-lg border border-dashed border-neutral-700 hover:border-neutral-500 bg-neutral-950 flex flex-col items-center justify-center cursor-pointer transition-colors text-neutral-400 hover:text-neutral-200">
                  <Upload className="w-5 h-5 mb-1" />
                  <span className="text-[10px]">Upload</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {/* Scheduling Options */}
            <div className="border-t border-neutral-800 pt-4">
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2.5">
                3. Dispatch Schedule
              </label>

              <div className="grid grid-cols-3 gap-2 mb-3">
                <button
                  type="button"
                  onClick={() => setScheduleMode('queue')}
                  className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                    scheduleMode === 'queue'
                      ? 'bg-indigo-600/10 border-indigo-500 text-indigo-300'
                      : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-medium text-xs text-neutral-200">
                    <Clock className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Next Open Queue</span>
                  </div>
                  <p className="text-[10px] text-neutral-400 mt-1">Tomorrow at 09:00 AM</p>
                </button>

                <button
                  type="button"
                  onClick={() => setScheduleMode('custom')}
                  className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                    scheduleMode === 'custom'
                      ? 'bg-indigo-600/10 border-indigo-500 text-indigo-300'
                      : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-medium text-xs text-neutral-200">
                    <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Exact Date & Time</span>
                  </div>
                  <p className="text-[10px] text-neutral-400 mt-1">Pick specific timestamp</p>
                </button>

                <button
                  type="button"
                  onClick={() => setScheduleMode('now')}
                  className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                    scheduleMode === 'now'
                      ? 'bg-amber-500/10 border-amber-500 text-amber-300'
                      : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-medium text-xs text-neutral-200">
                    <Send className="w-3.5 h-3.5 text-amber-400" />
                    <span>Publish Right Now</span>
                  </div>
                  <p className="text-[10px] text-neutral-400 mt-1">Instant simulated dispatch</p>
                </button>
              </div>

              {/* Custom Date & Time Inputs */}
              {scheduleMode === 'custom' && (
                <div className="flex gap-3 p-3 bg-neutral-950 border border-neutral-800 rounded-lg">
                  <div className="flex-1">
                    <label className="block text-[11px] text-neutral-400 mb-1">Date</label>
                    <input
                      type="date"
                      value={scheduledDate}
                      onChange={(e) => setScheduledDate(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-neutral-900 border border-neutral-700 rounded text-xs text-neutral-100"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-[11px] text-neutral-400 mb-1">Time</label>
                    <input
                      type="time"
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-neutral-900 border border-neutral-700 rounded text-xs text-neutral-100"
                    />
                  </div>
                </div>
              )}

              {/* Best Times Recommendation Hint */}
              <div className="mt-2.5 p-2.5 bg-neutral-950/80 border border-neutral-800 rounded-lg flex items-center justify-between text-[11px]">
                <div className="text-neutral-400">
                  <span className="font-semibold text-neutral-300 mr-1">Recommended for LinkedIn:</span>
                  <span>Tue 08:30 AM · Peak B2B engagement</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setScheduleMode('custom');
                    const nextTue = new Date();
                    nextTue.setDate(nextTue.getDate() + ((2 + 7 - nextTue.getDay()) % 7 || 7));
                    setScheduledDate(nextTue.toISOString().slice(0, 10));
                    setScheduledTime('08:30');
                  }}
                  className="text-indigo-400 hover:underline font-medium cursor-pointer"
                >
                  Set Optimal Time
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Live Feed Previews */}
          <div className="lg:col-span-5 p-6 bg-neutral-950/60 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  Live Feed Preview
                </span>

                {/* Preview Network Selector */}
                <div className="flex items-center gap-1 bg-neutral-900 p-0.5 rounded-lg border border-neutral-800">
                  {selectedPlatforms.map((plat) => (
                    <button
                      key={plat}
                      type="button"
                      onClick={() => setPreviewPlatform(plat)}
                      className={`px-2 py-1 text-[11px] rounded font-medium transition-colors capitalize cursor-pointer ${
                        previewPlatform === plat
                          ? 'bg-neutral-800 text-neutral-100 shadow'
                          : 'text-neutral-400 hover:text-neutral-200'
                      }`}
                    >
                      {plat}
                    </button>
                  ))}
                </div>
              </div>

              {/* The Realistic Feed Mockup */}
              <div className="py-2">
                <PlatformPreview
                  platform={previewPlatform}
                  post={{
                    title,
                    masterCaption,
                    mediaUrls,
                    customizations,
                  }}
                  account={accounts.find((a) => a.platform === previewPlatform)}
                />
              </div>
            </div>

            {/* Modal Bottom Actions */}
            <div className="pt-4 border-t border-neutral-800 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-neutral-400 hover:text-neutral-100 hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer"
              >
                Cancel
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleSubmit(false)}
                  className="px-4 py-2 text-xs font-medium text-neutral-200 bg-neutral-800 hover:bg-neutral-700 rounded-lg transition-colors cursor-pointer"
                >
                  {scheduleMode === 'now' ? 'Save as Draft' : 'Schedule Post'}
                </button>

                <button
                  type="button"
                  onClick={() => handleSubmit(true)}
                  className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors shadow-sm shadow-indigo-600/30 cursor-pointer flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Publish Now</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
