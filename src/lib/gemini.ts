import { GoogleGenAI } from '@google/genai';
import { SocialPlatform } from '../types/social';

// Get API key from env if available
const apiKey = (import.meta as any).env?.VITE_GEMINI_API_KEY || (typeof process !== 'undefined' && process.env?.GEMINI_API_KEY) || '';

let aiClient: GoogleGenAI | null = null;
if (apiKey) {
  try {
    aiClient = new GoogleGenAI({ apiKey });
  } catch (err) {
    console.warn('Could not initialize GoogleGenAI client with key:', err);
  }
}

export interface AIGenerateOptions {
  platform?: SocialPlatform;
  tone: 'engaging' | 'professional' | 'punchy' | 'storytelling' | 'humorous';
  includeHashtags?: boolean;
  includeCallToAction?: boolean;
  targetAudience?: string;
}

export async function generateTailoredCaption(
  sourceCaption: string,
  options: AIGenerateOptions
): Promise<{ caption: string; hashtags: string[]; firstComment?: string }> {
  const { platform, tone, includeHashtags = true, includeCallToAction = true } = options;

  // Try real Gemini API if key is present
  if (aiClient) {
    try {
      const prompt = `You are an elite social media strategist and copywriter.
Task: Adapt and optimize the following master post content for ${platform ? platform.toUpperCase() : 'multiple platforms'}.

Original Draft:
"${sourceCaption}"

Tone: ${tone}
Platform specific guidelines:
- If Twitter/X: Strictly under 280 characters, strong hook, high readability.
- If LinkedIn: Professional, clear value proposition, thought leadership, short paragraphs, strong conclusion/CTA.
- If Instagram: Engaging, warm, friendly emoji accents, formatted whitespace, captivating first line.
- If Facebook: Conversational, community-focused, questions that drive comments.

${includeHashtags ? 'Provide 3-5 high-converting hashtags.' : 'Do not include hashtags in the main body.'}
${includeCallToAction ? 'Include a clear Call To Action (e.g. comment below, check link, share thoughts).' : ''}

Respond in clean JSON format matching this schema:
{
  "caption": "The complete platform-ready post caption",
  "hashtags": ["#tag1", "#tag2", "#tag3"],
  "firstComment": "Recommended first comment (especially for Instagram hashtag placement or bonus link)"
}`;

      const response = await aiClient.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        },
      });

      if (response.text) {
        const parsed = JSON.parse(response.text);
        return {
          caption: parsed.caption || sourceCaption,
          hashtags: Array.isArray(parsed.hashtags) ? parsed.hashtags : [],
          firstComment: parsed.firstComment || '',
        };
      }
    } catch (e) {
      console.warn('Gemini API call failed, falling back to smart heuristic adapter:', e);
    }
  }

  // High-fidelity fallback / offline generator tailored to social media mechanics
  return smartHeuristicAdapter(sourceCaption, options);
}

function smartHeuristicAdapter(
  sourceCaption: string,
  options: AIGenerateOptions
): { caption: string; hashtags: string[]; firstComment?: string } {
  const { platform, tone, includeHashtags = true, includeCallToAction = true } = options;
  const rawText = sourceCaption.trim();

  let modifiedCaption = rawText;
  let hashtags: string[] = [];
  let firstComment: string | undefined = undefined;

  // Platform-specific rules
  if (platform === 'twitter') {
    // Compress and make punchy <280 chars
    let hook = '⚡ Key Takeaway:\n';
    if (tone === 'punchy') hook = '💡 Quick reminder:\n';
    if (tone === 'storytelling') hook = '🧵 A short insight on building:\n';

    let core = rawText.replace(/\n\s*\n/g, '\n').slice(0, 190);
    if (rawText.length > 190) core += '...';

    hashtags = ['#Productivity', '#Growth', '#Strategy'];
    const tagsString = includeHashtags ? `\n\n${hashtags.slice(0, 3).join(' ')}` : '';
    const cta = includeCallToAction ? '\n\nThoughts?' : '';

    modifiedCaption = `${hook}${core}${cta}${tagsString}`.slice(0, 275);
  } else if (platform === 'linkedin') {
    // Structured, professional, thought leadership
    const lines = rawText.split('\n').filter(Boolean);
    const firstLine = lines[0] || 'A critical observation on modern workflows:';
    const rest = lines.slice(1).join('\n\n') || 'Consistency and intentional distribution separate thriving operations from stalled ones.';

    hashtags = ['#Leadership', '#Innovation', '#DigitalTransformation', '#FutureOfWork'];

    const cta = includeCallToAction ? '\n\nAgree or disagree? Drop your perspective in the comments below.' : '';
    const tagSection = includeHashtags ? `\n\n${hashtags.join(' ')}` : '';

    modifiedCaption = `${firstLine}\n\n${rest}\n\nHere are 3 core pillars to keep in mind:\n1. Automate repetitive distribution\n2. Adapt voice natively per platform\n3. Protect high-leverage focus time${cta}${tagSection}`;
  } else if (platform === 'instagram') {
    // Visual, warm, aesthetic linebreaks, first comment hashtags
    hashtags = ['#socialmediamarketing', '#creatorstudio', '#contentstrategy', '#automationtools', '#digitalgrowth'];
    firstComment = hashtags.join(' ');

    const cta = includeCallToAction ? '\n\n👉 Save this post for your next campaign planning session!\nLink in bio for full details.' : '';

    modifiedCaption = `✨ ${rawText}\n\nWhat’s your current go-to strategy? Let us know below 👇${cta}`;
  } else if (platform === 'facebook') {
    hashtags = ['#MarketingTips', '#SmallBusinessGrowth'];
    const cta = includeCallToAction ? '\n\nWhat has been your team\'s biggest win this month? We\'d love to hear your thoughts!' : '';
    modifiedCaption = `${rawText}\n\nShare this with a colleague who needs to see it!${cta}`;
  } else {
    hashtags = ['#SocialScheduler', '#Productivity', '#BuildInPublic'];
    modifiedCaption = `${rawText}\n\nAutomate your publishing with OmniPost.`;
  }

  return {
    caption: modifiedCaption,
    hashtags,
    firstComment,
  };
}
