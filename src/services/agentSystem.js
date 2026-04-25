// Agent System — connects to ADK backend + image generation
const API_BASE = import.meta.env.DEV ? 'http://localhost:3001' : '';
const CONTEXT_KEY = 'promptmedia_context';

function getContext() {
  try {
    const raw = localStorage.getItem(CONTEXT_KEY);
    return raw ? JSON.parse(raw) : { sessionId: null, conversations: [], userId: 'user-1' };
  } catch { return { sessionId: null, conversations: [], userId: 'user-1' }; }
}

function saveContext(ctx) { localStorage.setItem(CONTEXT_KEY, JSON.stringify(ctx)); }

class AgentSystem {
  constructor() {
    this.context = getContext();
    this.isOnline = true;
  }

  async checkHealth() {
    try {
      const res = await fetch(`${API_BASE}/api/health`);
      const data = await res.json();
      this.isOnline = data.status === 'ok';
      return data;
    } catch { this.isOnline = false; return { status: 'offline' }; }
  }

  async sendMessage(message) {
    this.context.conversations.push({ id: Date.now(), role: 'user', text: message, timestamp: new Date().toISOString() });
    try {
      const res = await fetch(`${API_BASE}/api/chat`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, userId: this.context.userId, sessionId: this.context.sessionId }),
      });
      const data = await res.json();
      if (data.sessionId) this.context.sessionId = data.sessionId;
      const assistantMsg = { id: Date.now() + 1, role: 'assistant', text: data.response, agent: data.activeAgent || 'promptmedia', fallback: data.fallback || false, timestamp: new Date().toISOString() };
      this.context.conversations.push(assistantMsg);
      if (this.context.conversations.length > 50) this.context.conversations = this.context.conversations.slice(-50);
      saveContext(this.context);
      return assistantMsg;
    } catch (error) {
      console.error('API call failed:', error);
      const fallbackMsg = { id: Date.now() + 1, role: 'assistant', text: this.getFallbackResponse(message), agent: 'promptmedia', fallback: true, timestamp: new Date().toISOString() };
      this.context.conversations.push(fallbackMsg);
      saveContext(this.context);
      return fallbackMsg;
    }
  }

  async generateImage(prompt) {
    try {
      const res = await fetch(`${API_BASE}/api/generate-image`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      if (!res.ok) throw new Error(`Image generation failed: ${res.status}`);
      return await res.json();
    } catch (error) {
      console.error('Image generation failed:', error);
      throw error;
    }
  }

  getConversations() { return this.context.conversations; }

  clearConversations() {
    this.context = { sessionId: null, conversations: [], userId: 'user-1' };
    saveContext(this.context);
  }

  getFallbackResponse(message) {
    const lower = message.toLowerCase();
    if (lower.match(/generate|create|make|drop/)) return "I'd love to generate that! Describe your image with more detail — colors, mood, composition.";
    if (lower.match(/style|abstract|surreal/)) return "Great style choice! Popular styles: surreal, abstract, cyberpunk, watercolor, photorealistic. Describe your scene!";
    const general = [
      "Describe any scene or feeling — like 'a neon city reflected in rain puddles at midnight'. I'll refine it into the perfect prompt.",
      "Let your imagination run wild! Try something surreal, like 'a library where books fly like birds through a galaxy of colors'.",
      "What visual story do you want to tell? Describe a scene with mood, lighting, and style — I'll transform it into AI art.",
    ];
    return general[Math.floor(Math.random() * general.length)];
  }
}

const agentSystem = new AgentSystem();
export default agentSystem;
