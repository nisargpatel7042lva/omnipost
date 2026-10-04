export type SocialPlatform = 'instagram' | 'facebook' | 'twitter' | 'linkedin' | 'whatsapp' | 'threads' | 'pinterest';

export type PostStatus = 'draft' | 'scheduled' | 'publishing' | 'published' | 'failed';

export interface FreeTierCredentials {
  // Meta Cloud API (Free tier: Instagram + Facebook Pages + WhatsApp 1,000 free conversations/month)
  metaAccessToken?: string;
  metaInstagramUserId?: string;
  metaFacebookPageId?: string;
  // WhatsApp Cloud API (Free 1,000 service conversations/month)
  whatsAppPhoneNumberId?: string;
  whatsAppRecipientPhone?: string; // default target phone or group
  whatsAppDirectWebMode?: boolean; // fallback 1-click free web send
  // LinkedIn Free Developer Token
  linkedInAccessToken?: string;
  linkedInAuthorUrn?: string;
  // Twitter / X Free Developer API
  twitterApiKey?: string;
  twitterApiSecret?: string;
  twitterAccessToken?: string;
  twitterAccessSecret?: string;
  twitterBearerToken?: string;
}

export interface SocialAccount {
  id: string;
  platform: SocialPlatform;
  name: string;
  handle: string;
  avatar: string;
  connected: boolean;
  followersCount: number;
  apiScope: string;
  lastSync: string;
  isFreeTier?: boolean;
}

export interface PlatformCustomization {
  enabled: boolean;
  caption?: string;
  firstComment?: string; // e.g. for Instagram hashtags
  mediaUrls?: string[];
  linkUrl?: string;
  whatsAppPhone?: string; // recipient phone override for WhatsApp
  whatsAppSendMode?: 'cloud_api' | 'web_redirect';
}

export interface SocialPost {
  id: string;
  title: string;
  masterCaption: string;
  mediaUrls: string[];
  mediaType: 'image' | 'video' | 'none';
  targetPlatforms: SocialPlatform[];
  customizations: Partial<Record<SocialPlatform, PlatformCustomization>>;
  scheduledAt: string; // ISO 8601 string
  publishedAt?: string;
  status: PostStatus;
  createdAt: string;
  tags?: string[];
  analytics?: {
    impressions: number;
    likes: number;
    comments: number;
    shares: number;
    clicks: number;
  };
}

export interface DispatchLog {
  id: string;
  postId: string;
  postTitle: string;
  platform: SocialPlatform;
  timestamp: string;
  status: 'success' | 'failed';
  endpoint: string;
  httpStatus: number;
  responsePayload: Record<string, any>;
  durationMs: number;
  isLiveApi?: boolean;
  notes?: string;
}

export interface QueueSlot {
  id: string;
  dayOfWeek: number; // 0 = Sunday, 1 = Monday, ...
  time: string; // HH:mm format, e.g. "09:00"
  label: string;
  platform?: SocialPlatform;
}

export interface BestTimeRecommendation {
  platform: SocialPlatform;
  bestDay: string;
  bestTimes: string[];
  peakEngagementReason: string;
}

