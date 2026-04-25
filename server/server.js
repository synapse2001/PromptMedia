import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { InMemoryRunner } from '@google/adk';
import { GoogleGenAI } from '@google/genai';
import { rootAgent } from './agent.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Serve frontend static files in production
app.use(express.static(path.join(__dirname, 'dist')));

// Initialize the ADK runner
const runner = new InMemoryRunner({ agent: rootAgent, appName: 'promptmedia' });

// Initialize Gemini for image generation
const genai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GENAI_API_KEY || process.env.GEMINI_API_KEY,
});

// ─── API: Chat endpoint (ADK Agent) ──────────────────────
app.post('/api/chat', async (req, res) => {
  try {
    const { message, userId = 'user-1', sessionId } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'message is required' });
    }

    // Create or reuse session
    let sid = sessionId;
    if (sid) {
      const existingSession = await runner.sessionService.getSession({
        appName: 'promptmedia',
        userId,
        sessionId: sid,
      });
      if (!existingSession) sid = null;
    }

    if (!sid) {
      const session = await runner.sessionService.createSession({
        appName: 'promptmedia',
        userId,
      });
      sid = session.id;
    }

    // Convert to ADK message
    const newMessage = { role: 'user', parts: [{ text: message }] };

    // Run the agent
    const events = [];
    for await (const event of runner.runAsync({ userId, sessionId: sid, newMessage })) {
      if (event.errorCode) {
        throw new Error(`ADK Error: ${event.errorCode} - ${event.errorMessage}`);
      }
      events.push(event);
    }

    // Extract response
    let responseText = '';
    let activeAgent = 'promptmedia';

    for (const event of events) {
      if (event.content && event.content.parts) {
        for (const part of event.content.parts) {
          if (part.text) {
            responseText += part.text;
          }
        }
      }
      if (event.author && event.author !== 'user') {
        activeAgent = event.author;
      }
    }

    res.json({
      response: responseText,
      sessionId: sid,
      activeAgent,
    });
  } catch (error) {
    console.error('Chat error:', error);

    const fallbacks = [
      "I love that creative vision! Try saying it a bit differently and I'll help refine it into the perfect prompt. Think about colors, mood, and composition.",
      "That sounds like an amazing concept! Describe the scene in more detail — what's the lighting like? What style are you imagining? Abstract? Surreal? Photorealistic?",
      "Great idea! I'd suggest starting with a subject, then adding style and mood. For example: 'a cosmic whale swimming through nebula clouds in watercolor style'.",
    ];

    res.json({
      response: fallbacks[Math.floor(Math.random() * fallbacks.length)],
      sessionId: req.body.sessionId || 'fallback',
      activeAgent: 'promptmedia',
      fallback: true,
    });
  }
});

// ─── API: Image Generation (Gemini 2.5 Flash Image) ──────
app.post('/api/generate-image', async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'prompt is required' });
    }

    console.log(`🎨 Generating image for prompt: "${prompt.substring(0, 80)}..."`);

    const response = await genai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      config: {
        responseModalities: ['IMAGE', 'TEXT'],
      },
      contents: [{
        role: 'user',
        parts: [{ text: prompt }],
      }],
    });

    // Extract image and text from response
    let imageData = null;
    let mimeType = null;
    let caption = '';

    if (response.candidates && response.candidates[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          imageData = part.inlineData.data;
          mimeType = part.inlineData.mimeType;
        } else if (part.text) {
          caption += part.text;
        }
      }
    }

    if (!imageData) {
      throw new Error('No image generated');
    }

    console.log(`✅ Image generated (${mimeType}), caption: "${caption.substring(0, 50)}..."`);

    res.json({
      image: imageData,
      mimeType: mimeType || 'image/png',
      caption: caption || '',
      prompt,
    });
  } catch (error) {
    console.error('Image generation error:', error);
    res.status(500).json({
      error: 'Failed to generate image',
      message: error.message,
    });
  }
});

// ─── API: Health check ──────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    agent: 'promptmedia-adk',
    hasApiKey: !!(process.env.GOOGLE_GENAI_API_KEY || process.env.GEMINI_API_KEY),
  });
});

// React SPA Catch-all
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../dist/index.html'));
});

// ─── Start server ────────────────────────────────────────
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`\n🎨 PromptMedia Server running at http://localhost:${PORT}`);
  console.log(`   ADK Agent: promptmedia (gemini-2.5-flash)`);
  console.log(`   Image Gen: gemini-2.5-flash-preview-05-20`);
  console.log(`   Endpoints:`);
  console.log(`     POST /api/chat           → Agent conversation`);
  console.log(`     POST /api/generate-image  → Image generation`);
  console.log(`     GET  /api/health          → Health check\n`);
});
