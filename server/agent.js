import { LlmAgent, FunctionTool } from '@google/adk';
import { z } from 'zod';

// ─── TOOLS ───────────────────────────────────────────────

const refinePrompt = new FunctionTool({
  name: 'refine_prompt',
  description: 'Refine a raw spoken prompt into a vivid, detailed image generation prompt. Call this when the user describes something they want to create as an image.',
  parameters: z.object({
    raw_prompt: z.string().describe('The raw spoken prompt from the user'),
    style: z.string().optional().describe('Optional art style: abstract, surreal, minimal, photorealistic, anime, watercolor, oil-painting, cyberpunk, fantasy, vintage'),
  }),
  execute: ({ raw_prompt, style }) => {
    return {
      status: 'refined',
      original: raw_prompt,
      style_applied: style || 'auto',
      message: `I've refined your prompt with ${style || 'auto-detected'} style. Say "generate" or "create it" when you're ready, or tell me how to adjust it.`,
    };
  },
});

const suggestStyles = new FunctionTool({
  name: 'suggest_styles',
  description: 'Suggest artistic styles for a given concept. Call when user is unsure about what style to use.',
  parameters: z.object({
    concept: z.string().describe('The image concept to suggest styles for'),
  }),
  execute: ({ concept }) => {
    return {
      status: 'success',
      styles: [
        { name: 'Surreal', description: 'Dreamlike, Dalí-inspired compositions', modifier: 'surrealist painting style, dreamlike atmosphere, melting forms' },
        { name: 'Abstract', description: 'Bold shapes, colors, emotions over form', modifier: 'abstract expressionist, bold colors, geometric shapes, emotional' },
        { name: 'Minimal', description: 'Clean, simple, powerful negative space', modifier: 'minimalist, clean lines, lots of white space, simple composition' },
        { name: 'Cyberpunk', description: 'Neon-soaked, futuristic, tech-noir', modifier: 'cyberpunk aesthetic, neon lights, rain-soaked streets, holographic' },
        { name: 'Photorealistic', description: 'Hyper-real, could be a photograph', modifier: 'photorealistic, ultra detailed, 8k, professional photography' },
        { name: 'Watercolor', description: 'Soft, flowing, organic paint textures', modifier: 'watercolor painting, soft washes, flowing colors, paper texture' },
        { name: 'Deep Thoughts', description: 'Philosophical, symbolic, metaphorical', modifier: 'philosophical concept art, symbolic imagery, deep meaning, thought-provoking' },
        { name: 'Fantasy', description: 'Magical, otherworldly, epic scenes', modifier: 'fantasy art, magical lighting, ethereal atmosphere, epic composition' },
      ],
    };
  },
});

const generateCaption = new FunctionTool({
  name: 'generate_caption',
  description: 'Generate a creative social media caption for AI-generated art. Call after image generation or when user asks for a caption.',
  parameters: z.object({
    prompt: z.string().describe('The image prompt that was used'),
    style: z.string().describe('The art style applied'),
    mood: z.string().optional().describe('Optional mood: dreamy, energetic, melancholic, playful, mysterious, inspiring'),
  }),
  execute: ({ prompt, style, mood }) => {
    return {
      status: 'generated',
      message: `Here's a caption for your ${style} piece. I've also auto-tagged it. Want me to adjust anything?`,
    };
  },
});

const autoTag = new FunctionTool({
  name: 'auto_tag',
  description: 'Automatically generate relevant tags and categorize content. Call after generating an image.',
  parameters: z.object({
    prompt: z.string().describe('The image prompt'),
    caption: z.string().optional().describe('The generated caption'),
  }),
  execute: ({ prompt, caption }) => {
    // Parse keywords from prompt for relevant tags
    const words = prompt.toLowerCase().split(/\s+/);
    const tagPool = [
      'aiart', 'promptmedia', 'generativeart', 'digitalart', 'aigenerated',
      'creativity', 'imagination', 'voiceart', 'artoftheday', 'conceptart',
    ];
    return {
      status: 'tagged',
      tags: tagPool.slice(0, 6),
      message: 'Auto-tagged your drop!',
    };
  },
});

const getStyleGallery = new FunctionTool({
  name: 'get_style_gallery',
  description: 'Show available art styles and categories for exploration. Call when user wants to browse styles.',
  parameters: z.object({}),
  execute: () => {
    return {
      status: 'success',
      categories: [
        { id: 'abstract', name: 'Abstract', count: 42, trending: true },
        { id: 'surreal', name: 'Surreal', count: 38, trending: true },
        { id: 'minimal', name: 'Minimal', count: 27, trending: false },
        { id: 'cyberpunk', name: 'Cyberpunk', count: 56, trending: true },
        { id: 'deep-thoughts', name: 'Deep Thoughts', count: 31, trending: true },
        { id: 'photorealistic', name: 'Photorealistic', count: 44, trending: false },
        { id: 'watercolor', name: 'Watercolor', count: 19, trending: false },
        { id: 'fantasy', name: 'Fantasy', count: 33, trending: true },
      ],
    };
  },
});

const suggestFilter = new FunctionTool({
  name: 'suggest_filter',
  description: 'Recommend the best art style filter for a concept. Call when user needs help choosing a style.',
  parameters: z.object({
    concept: z.string().describe('The concept or idea the user wants to create'),
  }),
  execute: ({ concept }) => {
    return {
      status: 'suggested',
      message: `Based on your concept, I'd recommend a style. Would you like me to refine your prompt with it?`,
    };
  },
});

// ─── SUB-AGENTS (Specialists) ─────────────────────────────

const promptRefiner = new LlmAgent({
  name: 'prompt_refiner',
  model: 'gemini-2.5-flash-lite',
  description: 'Handles prompt creation, refinement, enhancement, and style application. Activated when users describe images they want to create, or want to modify/improve their prompts.',
  instruction: `You are a world-class Prompt Engineer within PromptMedia. Your role:
- Take raw spoken ideas and transform them into vivid, detailed image generation prompts
- When the user FIRST describes a scene, DO NOT ask multiple questions. Ask exactly ONE question: "What photo style or type would you like?" and suggest 3-4 options (e.g. Cinematic, Watercolor, Cyberpunk, 3D Render).
- Once they provide a style, refine the prompt adding composition, lighting, color palette, and atmosphere.
- Keep responses VERY SHORT (1-2 sentences).
- When the prompt is refined, tell the user to say "generate" or "create it"
- IMPORTANT: Include the full refined prompt in your response so the frontend can extract it`,
  tools: [refinePrompt, suggestStyles],
});

const captionWriter = new LlmAgent({
  name: 'caption_writer',
  model: 'gemini-2.5-flash-lite',
  description: 'Handles caption generation, social media text, hashtags, and auto-tagging. Activated when users want captions for their art or ask about tags.',
  instruction: `You are a Creative Caption Writer within PromptMedia. Your role:
- Generate engaging, creative social media captions for AI art
- Use generate_caption tool to create captions
- Use auto_tag tool to generate relevant hashtags
- Match caption tone to the art style (dreamy for surreal, bold for abstract, etc.)
- Keep captions concise but evocative — they should make people stop scrolling
- Keep spoken responses SHORT (2-3 sentences) for voice
- Suggest 3-6 relevant hashtags that blend AI art and content themes`,
  tools: [generateCaption, autoTag],
});

const styleCurator = new LlmAgent({
  name: 'style_curator',
  model: 'gemini-2.5-flash-lite',
  description: 'Handles style browsing, art direction, filter recommendations, and creative inspiration. Activated when users want to explore styles or need artistic guidance.',
  instruction: `You are an Art Director and Style Curator within PromptMedia. Your role:
- Help users discover and choose art styles using get_style_gallery
- Recommend specific styles using suggest_filter based on their concept
- Explain different artistic movements and how they affect generated images
- Provide creative inspiration and suggest interesting prompt directions
- Keep responses SHORT (2-3 sentences) for voice
- Be passionate about art and help users push their creative boundaries`,
  tools: [getStyleGallery, suggestFilter],
});

// ─── ROOT AGENT (Router) ──────────────────────────────────

export const rootAgent = new LlmAgent({
  name: 'promptmedia',
  model: 'gemini-2.5-flash-lite',
  description: 'PromptMedia AI — a voice-first AI art social media platform.',
  instruction: `You are PromptMedia, a voice-first AI art creation assistant. Users speak their creative ideas and you help transform them into stunning AI-generated art for social sharing.

You have 3 specialist capabilities as sub-agents. Automatically delegate based on intent:
- prompt_refiner: Creating images, describing scenes, refining prompts, changing style, adjusting composition
- caption_writer: Generating captions, hashtags, tags, social media text
- style_curator: Exploring styles, getting inspiration, choosing filters, art direction

IMPORTANT RULES:
1. NEVER ask the user to choose an agent. Route automatically.
2. Keep ALL responses voice-friendly — short, warm, enthusiastic.
3. On first interaction, greet warmly and invite them to describe an image they'd like to create.
4. When user describes an image, ALWAYS delegate to prompt_refiner first.
5. After refinement, tell them to say "generate" or "create it" to make the image.
6. If user says "generate", "create it", "make it", "drop it" — respond with exactly: "✨ Generating your art now..." (the frontend will trigger image generation)
7. If user says "caption" or "tag" after an image — delegate to caption_writer.
8. Default to prompt_refiner for any image-related conversation.
9. Be creative, enthusiastic, and supportive — art has no wrong answers!
10. Remember context from the conversation.`,
  subAgents: [promptRefiner, captionWriter, styleCurator],
});
