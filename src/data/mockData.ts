import { SocialAccount, SocialPost, QueueSlot, BestTimeRecommendation, SocialPlatform } from '../types/social';

export const PLATFORM_CONFIGS: Record<SocialPlatform, {
  name: string;
  charLimit: number;
  hashtagLimit: number;
  bestAspectRatio: string;
  mediaAllowed: ('image' | 'video')[];
  color: string;
  badgeBg: string;
  textColor: string;
  iconName: string;
  apiDocsUrl: string;
  freeTierInfo: string;
}> = {
  whatsapp: {
    name: 'WhatsApp',
    charLimit: 4096,
    hashtagLimit: 0,
    bestAspectRatio: '1:1 or 16:9',
    mediaAllowed: ['image', 'video'],
    color: '#25D366',
    badgeBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    textColor: 'text-emerald-400',
    iconName: 'MessageSquare',
    apiDocsUrl: 'https://developers.facebook.com/docs/whatsapp/cloud-api',
    freeTierInfo: 'Free 1,000 service conversations/month on WhatsApp Cloud API + Unlimited free WhatsApp Web Click-to-Send.',
  },
  instagram: {
    name: 'Instagram',
    charLimit: 2200,
    hashtagLimit: 30,
    bestAspectRatio: '1:1 or 4:5',
    mediaAllowed: ['image', 'video'],
    color: '#E1306C',
    badgeBg: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    textColor: 'text-rose-400',
    iconName: 'Instagram',
    apiDocsUrl: 'https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/content-publishing',
    freeTierInfo: 'Meta Graph API has standard free access (up to 200 calls/hour & 25 posts/day per account).',
  },
  facebook: {
    name: 'Facebook Page',
    charLimit: 63206,
    hashtagLimit: 10,
    bestAspectRatio: '1.91:1 or 1:1',
    mediaAllowed: ['image', 'video'],
    color: '#1877F2',
    badgeBg: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    textColor: 'text-blue-400',
    iconName: 'Facebook',
    apiDocsUrl: 'https://developers.facebook.com/docs/pages/publishing',
    freeTierInfo: 'Free publishing via Meta Graph API using your Facebook Page access token.',
  },
  twitter: {
    name: 'X (Twitter)',
    charLimit: 280,
    hashtagLimit: 4,
    bestAspectRatio: '16:9',
    mediaAllowed: ['image', 'video'],
    color: '#F4F4F5',
    badgeBg: 'bg-neutral-500/10 text-neutral-300 border-neutral-500/20',
    textColor: 'text-neutral-200',
    iconName: 'Twitter',
    apiDocsUrl: 'https://developer.x.com/en/docs/x-api/tweets/manage-tweets/api-reference/post-tweets',
    freeTierInfo: 'X API v2 Free tier allows 500-1,500 write-only posts/month without paying.',
  },
  linkedin: {
    name: 'LinkedIn',
    charLimit: 3000,
    hashtagLimit: 5,
    bestAspectRatio: '1.91:1 or 1:1',
    mediaAllowed: ['image', 'video'],
    color: '#0A66C2',
    badgeBg: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
    textColor: 'text-sky-400',
    iconName: 'Linkedin',
    apiDocsUrl: 'https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/posts-api',
    freeTierInfo: 'LinkedIn Developer Portal provides 100% free API tokens for personal & company page updates.',
  },
  threads: {
    name: 'Threads',
    charLimit: 500,
    hashtagLimit: 5,
    bestAspectRatio: '1:1',
    mediaAllowed: ['image', 'video'],
    color: '#FFFFFF',
    badgeBg: 'bg-zinc-500/10 text-zinc-300 border-zinc-500/20',
    textColor: 'text-zinc-200',
    iconName: 'AtSign',
    apiDocsUrl: 'https://developers.facebook.com/docs/threads',
    freeTierInfo: 'Included with free Meta Developer App registration.',
  },
  pinterest: {
    name: 'Pinterest',
    charLimit: 500,
    hashtagLimit: 20,
    bestAspectRatio: '2:3 vertical',
    mediaAllowed: ['image', 'video'],
    color: '#BD081C',
    badgeBg: 'bg-red-500/10 text-red-400 border-red-500/20',
    textColor: 'text-red-400',
    iconName: 'Pin',
    apiDocsUrl: 'https://developers.pinterest.com/docs/api/v5/',
    freeTierInfo: 'Free Standard API access for board pins.',
  },
};

export const INITIAL_ACCOUNTS: SocialAccount[] = [
  {
    id: 'acc-wa-1',
    platform: 'whatsapp',
    name: 'WhatsApp Business Cloud',
    handle: '+1 (555) 019-2834 (Free Tier)',
    avatar: 'https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=150&auto=format&fit=crop&q=80',
    connected: true,
    followersCount: 1200,
    apiScope: 'whatsapp_business_messaging (1,000 Free Conversations/mo)',
    lastSync: 'Ready (Meta Cloud API)',
    isFreeTier: true,
  },
  {
    id: 'acc-ig-1',
    platform: 'instagram',
    name: 'Instagram Business',
    handle: '@your_brand_handle',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    connected: true,
    followersCount: 3400,
    apiScope: 'instagram_basic, instagram_content_publish (Free Standard)',
    lastSync: 'Ready (Meta Graph API)',
    isFreeTier: true,
  },
  {
    id: 'acc-li-1',
    platform: 'linkedin',
    name: 'LinkedIn Company / Profile',
    handle: 'in/your-profile',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    connected: true,
    followersCount: 5200,
    apiScope: 'w_member_social, w_organization_social (Free Dev Token)',
    lastSync: 'Ready (LinkedIn API)',
    isFreeTier: true,
  },
  {
    id: 'acc-tw-1',
    platform: 'twitter',
    name: 'X (Twitter)',
    handle: '@your_twitter',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    connected: true,
    followersCount: 2100,
    apiScope: 'tweet.write, tweet.read (Free Tier 500-1500 posts/mo)',
    lastSync: 'Ready (Twitter API v2)',
    isFreeTier: true,
  },
  {
    id: 'acc-fb-1',
    platform: 'facebook',
    name: 'Facebook Page',
    handle: 'facebook.com/yourpage',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    connected: true,
    followersCount: 4800,
    apiScope: 'pages_manage_posts, pages_read_engagement (Free)',
    lastSync: 'Ready (Meta Page Access)',
    isFreeTier: true,
  },
];

export const SAMPLE_PRESET_IMAGES = [
  {
    id: 'img-launch',
    title: 'Product Announcement',
    url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    category: 'Product',
  },
  {
    id: 'img-desk',
    title: 'Minimal Workspace',
    url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop&q=80',
    category: 'Lifestyle',
  },
  {
    id: 'img-collab',
    title: 'Team Workshop',
    url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80',
    category: 'Culture',
  },
];

// Clean initial posts - 0 demo clutter as requested by user
export const INITIAL_POSTS: SocialPost[] = [];

export const INITIAL_QUEUE_SLOTS: QueueSlot[] = [
  { id: 'qs-1', dayOfWeek: 1, time: '09:00', label: 'Morning Peak (Mon 9:00 AM)' },
  { id: 'qs-2', dayOfWeek: 2, time: '10:00', label: 'Mid-Morning (Tue 10:00 AM)' },
  { id: 'qs-3', dayOfWeek: 3, time: '13:00', label: 'Mid-Week Lunch (Wed 1:00 PM)' },
  { id: 'qs-4', dayOfWeek: 4, time: '17:00', label: 'Evening Commute (Thu 5:00 PM)' },
  { id: 'qs-5', dayOfWeek: 5, time: '11:00', label: 'Friday Highlight (Fri 11:00 AM)' },
];

export const BEST_TIME_RECOMMENDATIONS: BestTimeRecommendation[] = [
  {
    platform: 'whatsapp',
    bestDay: 'Monday - Friday',
    bestTimes: ['10:00 AM', '02:30 PM', '06:00 PM'],
    peakEngagementReason: 'Direct messaging receives 98% open rates within 15 minutes during office transition hours.',
  },
  {
    platform: 'linkedin',
    bestDay: 'Tuesday & Thursday',
    bestTimes: ['08:30 AM', '12:00 PM', '05:15 PM'],
    peakEngagementReason: 'B2B decision-makers check feeds before morning standups and during midday transition breaks.',
  },
  {
    platform: 'twitter',
    bestDay: 'Wednesday & Friday',
    bestTimes: ['09:00 AM', '01:00 PM', '07:30 PM'],
    peakEngagementReason: 'High viral circulation during lunchtime news cycles and evening tech discussions.',
  },
  {
    platform: 'instagram',
    bestDay: 'Wednesday & Sunday',
    bestTimes: ['11:00 AM', '06:30 PM', '08:45 PM'],
    peakEngagementReason: 'Visual discovery spikes when users wind down in the evening after work.',
  },
  {
    platform: 'facebook',
    bestDay: 'Thursday & Saturday',
    bestTimes: ['09:30 AM', '01:00 PM', '04:00 PM'],
    peakEngagementReason: 'Strongest click-through rates occur on late weekday afternoons heading into the weekend.',
  },
];
