import React, { useState } from 'react';
import { SocialPlatform, SocialPost, SocialAccount } from '../types/social';
import { PLATFORM_CONFIGS } from '../data/mockData';
import { 
  Heart, MessageCircle, Send, Bookmark, MoreHorizontal, 
  Repeat2, Share2, ThumbsUp, MessageSquare, ExternalLink,
  CheckCircle2, Globe, Sparkles, CheckCheck, Phone, Video,
  Paperclip, Smile, Mic, ArrowLeft
} from 'lucide-react';

interface PlatformPreviewProps {
  post: Partial<SocialPost>;
  platform: SocialPlatform;
  account?: SocialAccount;
}

export const PlatformPreview: React.FC<PlatformPreviewProps> = ({ post, platform, account }) => {
  const [expanded, setExpanded] = useState(false);
  const config = PLATFORM_CONFIGS[platform];
  
  const custom = post.customizations?.[platform];
  const caption = (custom?.enabled && custom?.caption) ? custom.caption : (post.masterCaption || 'Your post caption will appear here...');
  const mediaUrls = (custom?.enabled && custom?.mediaUrls?.length) ? custom.mediaUrls : (post.mediaUrls || []);
  const firstComment = custom?.firstComment;

  const defaultAvatar = account?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80';
  const displayName = account?.name || 'Aura Studio';
  const handle = account?.handle || (platform === 'twitter' ? '@aurahq' : '@aurastudio');

  // WhatsApp Chat Preview
  if (platform === 'whatsapp') {
    const targetPhone = custom?.whatsAppPhone || '(Selected Contacts / Broadcast)';
    return (
      <div className="w-full max-w-sm mx-auto bg-[#0b141a] border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl text-neutral-100 text-xs flex flex-col h-[460px]">
        {/* WhatsApp Top App Bar */}
        <div className="bg-[#202c33] px-3 py-2 flex items-center justify-between text-neutral-200 border-b border-neutral-800">
          <div className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4 text-neutral-400" />
            <div className="w-8 h-8 rounded-full overflow-hidden bg-neutral-700 shrink-0">
              <img src={defaultAvatar} alt="WhatsApp Avatar" className="w-full h-full object-cover" />
            </div>
            <div className="min-w-0">
              <h4 className="font-semibold text-xs text-neutral-100 truncate">{displayName}</h4>
              <p className="text-[10px] text-emerald-400 truncate">online · Free WhatsApp Cloud API</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-neutral-400">
            <Video className="w-4 h-4" />
            <Phone className="w-4 h-4" />
            <MoreHorizontal className="w-4 h-4" />
          </div>
        </div>

        {/* WhatsApp Chat Wall with Doodle Backdrop */}
        <div className="flex-1 p-3 overflow-y-auto bg-[#0b141a] bg-[radial-gradient(#1f2c34_1px,transparent_1px)] [background-size:16px_16px] flex flex-col justify-end space-y-2">
          {/* Security Banner */}
          <div className="text-center">
            <span className="bg-[#182229] text-[10px] text-[#ffd279] px-2.5 py-1 rounded-md inline-block shadow-sm">
              🔒 Messages are end-to-end encrypted. Free 1,000 monthly conversations active.
            </span>
          </div>

          {/* Outgoing Message Bubble */}
          <div className="self-end max-w-[85%] bg-[#005c4b] text-neutral-100 rounded-xl rounded-tr-none p-2.5 shadow-md space-y-1.5">
            {mediaUrls.length > 0 && (
              <div className="rounded-lg overflow-hidden bg-black/30 max-h-44">
                <img 
                  src={mediaUrls[0]} 
                  alt="WhatsApp attached media" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover" 
                />
              </div>
            )}

            <div className="text-xs leading-relaxed whitespace-pre-line text-neutral-100 break-words">
              {caption}
            </div>

            <div className="flex items-center justify-end gap-1 text-[9px] text-emerald-200/80 pt-0.5">
              <span>Just now</span>
              <CheckCheck className="w-3.5 h-3.5 text-[#53bdeb]" />
            </div>
          </div>
        </div>

        {/* WhatsApp Bottom Input Bar */}
        <div className="bg-[#202c33] p-2 flex items-center gap-2">
          <Smile className="w-5 h-5 text-neutral-400" />
          <Paperclip className="w-5 h-5 text-neutral-400" />
          <div className="flex-1 bg-[#2a3942] rounded-full px-3 py-1.5 text-[11px] text-neutral-400">
            Message
          </div>
          <div className="w-8 h-8 rounded-full bg-[#00a884] flex items-center justify-center text-white">
            <Mic className="w-4 h-4" />
          </div>
        </div>
      </div>
    );
  }

  // Instagram Preview
  if (platform === 'instagram') {
    return (
      <div className="w-full max-w-sm mx-auto bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden shadow-2xl text-neutral-100 text-xs">
        {/* IG Header */}
        <div className="flex items-center justify-between px-3 py-2.5 border-b border-neutral-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full p-[2px] bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600">
              <img 
                src={defaultAvatar} 
                alt={displayName} 
                referrerPolicy="no-referrer"
                className="w-full h-full rounded-full object-cover bg-neutral-800" 
              />
            </div>
            <div>
              <div className="font-semibold text-neutral-100 flex items-center gap-1">
                {handle.replace('@', '')}
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 inline-block" />
              </div>
              <p className="text-[10px] text-neutral-400">Original audio</p>
            </div>
          </div>
          <button className="text-neutral-400 hover:text-neutral-200" title="Options">
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>

        {/* IG Media */}
        <div className="aspect-square bg-neutral-950 flex items-center justify-center relative overflow-hidden">
          {mediaUrls.length > 0 ? (
            <img 
              src={mediaUrls[0]} 
              alt="Post preview" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover" 
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-neutral-900 to-neutral-950 p-6 text-center text-neutral-500">
              <Sparkles className="w-8 h-8 text-neutral-600 mb-2" />
              <p className="text-xs">No media attached yet</p>
              <p className="text-[10px] text-neutral-600 mt-1">Instagram posts require at least 1 image or video</p>
            </div>
          )}
          {mediaUrls.length > 1 && (
            <span className="absolute top-2 right-2 px-2 py-0.5 bg-black/70 backdrop-blur-sm rounded-full text-[10px] font-medium text-white">
              1/{mediaUrls.length}
            </span>
          )}
        </div>

        {/* IG Action Bar */}
        <div className="p-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <Heart className="w-5 h-5 text-neutral-300 hover:text-rose-500 cursor-pointer" />
              <MessageCircle className="w-5 h-5 text-neutral-300 hover:text-neutral-100 cursor-pointer" />
              <Send className="w-5 h-5 text-neutral-300 hover:text-neutral-100 cursor-pointer" />
            </div>
            <Bookmark className="w-5 h-5 text-neutral-300 hover:text-neutral-100 cursor-pointer" />
          </div>

          <p className="font-semibold text-neutral-200 mb-1 text-[11px]">842 likes</p>

          {/* Caption */}
          <div className="text-neutral-300 leading-relaxed text-[11px]">
            <span className="font-semibold text-neutral-100 mr-1.5">{handle.replace('@', '')}</span>
            <span className="whitespace-pre-line">
              {expanded || caption.length <= 110 ? caption : `${caption.slice(0, 110)}... `}
            </span>
            {caption.length > 110 && !expanded && (
              <button 
                onClick={() => setExpanded(true)}
                className="text-neutral-500 hover:text-neutral-300 ml-1 font-medium"
              >
                more
              </button>
            )}
          </div>

          {/* Automated First Comment */}
          {firstComment && (
            <div className="mt-2 pt-2 border-t border-neutral-800/80 text-[10px] text-neutral-400">
              <span className="font-semibold text-neutral-300 mr-1.5">{handle.replace('@', '')}</span>
              <span className="text-rose-400/90 whitespace-pre-line">{firstComment}</span>
              <p className="text-[9px] text-neutral-500 mt-0.5">· Auto-posted first comment</p>
            </div>
          )}

          <p className="text-[9px] uppercase tracking-wider text-neutral-500 mt-2">Just now</p>
        </div>
      </div>
    );
  }

  // X / Twitter Preview
  if (platform === 'twitter') {
    return (
      <div className="w-full max-w-sm mx-auto bg-black border border-neutral-800 rounded-xl p-3.5 shadow-2xl text-neutral-100 text-xs">
        <div className="flex gap-2.5">
          <img 
            src={defaultAvatar} 
            alt={displayName} 
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-full object-cover shrink-0 bg-neutral-800" 
          />
          <div className="flex-1 min-w-0">
            {/* Author row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 min-w-0">
                <span className="font-bold text-neutral-100 truncate text-[12px]">{displayName}</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 fill-sky-400 shrink-0" />
                <span className="text-neutral-500 truncate text-[11px]">{handle}</span>
                <span className="text-neutral-600">·</span>
                <span className="text-neutral-500 text-[11px]">now</span>
              </div>
              <button className="text-neutral-500 hover:text-neutral-300" title="Options">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>

            {/* Tweet Text */}
            <div className="text-neutral-200 mt-1.5 leading-relaxed text-[12px] whitespace-pre-line break-words">
              {caption}
            </div>

            {/* Tweet Media */}
            {mediaUrls.length > 0 && (
              <div className="mt-2.5 rounded-xl overflow-hidden border border-neutral-800/80 bg-neutral-900">
                {mediaUrls.length === 1 ? (
                  <img 
                    src={mediaUrls[0]} 
                    alt="Tweet media" 
                    referrerPolicy="no-referrer"
                    className="w-full max-h-64 object-cover" 
                  />
                ) : (
                  <div className="grid grid-cols-2 gap-0.5">
                    {mediaUrls.slice(0, 4).map((url, i) => (
                      <img 
                        key={i} 
                        src={url} 
                        alt={`Tweet media ${i}`} 
                        referrerPolicy="no-referrer"
                        className="w-full h-28 object-cover" 
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Twitter Action Bar */}
            <div className="flex items-center justify-between mt-3 text-neutral-500 text-[11px] pt-1">
              <div className="flex items-center gap-1 hover:text-sky-400 cursor-pointer">
                <MessageSquare className="w-3.5 h-3.5" />
                <span>24</span>
              </div>
              <div className="flex items-center gap-1 hover:text-emerald-400 cursor-pointer">
                <Repeat2 className="w-3.5 h-3.5" />
                <span>12</span>
              </div>
              <div className="flex items-center gap-1 hover:text-rose-400 cursor-pointer">
                <Heart className="w-3.5 h-3.5" />
                <span>89</span>
              </div>
              <div className="flex items-center gap-1 hover:text-sky-400 cursor-pointer">
                <Share2 className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // LinkedIn Preview
  if (platform === 'linkedin') {
    return (
      <div className="w-full max-w-sm mx-auto bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden shadow-2xl text-neutral-100 text-xs">
        {/* Header */}
        <div className="p-3 border-b border-neutral-800/60 flex items-start justify-between">
          <div className="flex items-center gap-2">
            <img 
              src={defaultAvatar} 
              alt={displayName} 
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded object-cover bg-neutral-800" 
            />
            <div>
              <div className="font-semibold text-neutral-100 text-[12px] flex items-center gap-1">
                {displayName}
                <span className="text-[10px] text-neutral-400 font-normal">· 1st</span>
              </div>
              <p className="text-[10px] text-neutral-400 truncate max-w-[190px]">Building next-gen social automation</p>
              <div className="flex items-center gap-1 text-[9px] text-neutral-500 mt-0.5">
                <span>Just now</span>
                <span>·</span>
                <Globe className="w-2.5 h-2.5" />
              </div>
            </div>
          </div>
          <button className="text-neutral-500 hover:text-neutral-300" title="Options">
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>

        {/* LinkedIn Copy */}
        <div className="p-3 text-neutral-200 text-[11px] leading-relaxed whitespace-pre-line">
          {expanded || caption.length <= 160 ? caption : `${caption.slice(0, 160)}... `}
          {caption.length > 160 && !expanded && (
            <button 
              onClick={() => setExpanded(true)}
              className="text-sky-400 hover:underline ml-1 font-medium"
            >
              ...see more
            </button>
          )}
        </div>

        {/* Media */}
        {mediaUrls.length > 0 && (
          <div className="bg-neutral-950 border-y border-neutral-800/70">
            <img 
              src={mediaUrls[0]} 
              alt="LinkedIn post" 
              referrerPolicy="no-referrer"
              className="w-full max-h-56 object-cover" 
            />
          </div>
        )}

        {/* Reactions Counter */}
        <div className="px-3 py-1.5 flex items-center justify-between text-[10px] text-neutral-400 border-b border-neutral-800/60">
          <div className="flex items-center gap-1">
            <span className="w-4 h-4 rounded-full bg-sky-500 flex items-center justify-center text-[8px] text-white">👍</span>
            <span className="w-4 h-4 rounded-full bg-amber-500 -ml-1 flex items-center justify-center text-[8px] text-white">💡</span>
            <span>48 reactions</span>
          </div>
          <span>12 comments · 4 reposts</span>
        </div>

        {/* Reaction Buttons */}
        <div className="grid grid-cols-4 py-1 text-neutral-400 text-[10px] font-medium text-center">
          <button className="py-1.5 hover:bg-neutral-800/50 flex items-center justify-center gap-1 rounded transition-colors">
            <ThumbsUp className="w-3.5 h-3.5" /> Like
          </button>
          <button className="py-1.5 hover:bg-neutral-800/50 flex items-center justify-center gap-1 rounded transition-colors">
            <MessageSquare className="w-3.5 h-3.5" /> Comment
          </button>
          <button className="py-1.5 hover:bg-neutral-800/50 flex items-center justify-center gap-1 rounded transition-colors">
            <Repeat2 className="w-3.5 h-3.5" /> Repost
          </button>
          <button className="py-1.5 hover:bg-neutral-800/50 flex items-center justify-center gap-1 rounded transition-colors">
            <Send className="w-3.5 h-3.5" /> Send
          </button>
        </div>
      </div>
    );
  }

  // Facebook Preview (Default fallback)
  return (
    <div className="w-full max-w-sm mx-auto bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden shadow-2xl text-neutral-100 text-xs">
      <div className="p-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img 
            src={defaultAvatar} 
            alt={displayName} 
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-full object-cover bg-neutral-800" 
          />
          <div>
            <div className="font-semibold text-neutral-100 text-[12px]">{displayName}</div>
            <div className="flex items-center gap-1 text-[10px] text-neutral-400">
              <span>Just now</span>
              <span>·</span>
              <Globe className="w-2.5 h-2.5" />
            </div>
          </div>
        </div>
        <button className="text-neutral-500 hover:text-neutral-300" title="Options">
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>

      <div className="px-3 pb-2 text-neutral-200 text-[11px] leading-relaxed whitespace-pre-line">
        {caption}
      </div>

      {mediaUrls.length > 0 && (
        <div className="bg-neutral-950 border-y border-neutral-800/70">
          <img 
            src={mediaUrls[0]} 
            alt="Facebook post" 
            referrerPolicy="no-referrer"
            className="w-full max-h-56 object-cover" 
          />
        </div>
      )}

      <div className="px-3 py-1.5 flex items-center justify-between text-[10px] text-neutral-400 border-b border-neutral-800/60">
        <div className="flex items-center gap-1">
          <span className="w-4 h-4 rounded-full bg-blue-600 flex items-center justify-center text-[8px] text-white">👍</span>
          <span>36</span>
        </div>
        <span>8 comments · 2 shares</span>
      </div>

      <div className="grid grid-cols-3 py-1 text-neutral-400 text-[10px] font-medium text-center">
        <button className="py-1.5 hover:bg-neutral-800/50 flex items-center justify-center gap-1 rounded transition-colors">
          <ThumbsUp className="w-3.5 h-3.5" /> Like
        </button>
        <button className="py-1.5 hover:bg-neutral-800/50 flex items-center justify-center gap-1 rounded transition-colors">
          <MessageCircle className="w-3.5 h-3.5" /> Comment
        </button>
        <button className="py-1.5 hover:bg-neutral-800/50 flex items-center justify-center gap-1 rounded transition-colors">
          <Share2 className="w-3.5 h-3.5" /> Share
        </button>
      </div>
    </div>
  );
};
