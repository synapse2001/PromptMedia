# PromptMedia 🎨

PromptMedia is a **voice-first AI art social network** that radically simplifies generative art creation. Speak your imagination into the Voice Orb, let our multi-agent AI system refine your prompt, and drop stunning generated art directly into a social feed.

Built for the **GDG Agentic Premier League (Challenge 2)**.

## ✨ Features

- **Voice-First UX**: Zero typing required. Describe your scene naturally using the Web Speech API.
- **Multi-Agent Orchestration**: Powered by Google's Agentic Developer Kit (`@google/adk`). A routing agent dynamically delegates to three sub-agents:
  - ✏️ **Prompt Refiner**: Transforms raw ideas into highly-detailed artistic prompts.
  - ✍️ **Caption Writer**: Generates engaging social media text and auto-tags.
  - 🎭 **Style Curator**: Offers creative direction and art style suggestions.
- **Gemini Image Generation**: Direct integration with `gemini-2.5-flash-image` to generate stunning visuals.
- **Glassmorphic UI**: Beautiful React 19 SPA featuring 3D-flipping CSS cards, masonry feed layout, and a premium light-mode aesthetic.

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite 8, Material UI (MUI) 9, CSS 3D Transforms
- **Backend**: Node.js, Express
- **AI & Models**: 
  - `@google/adk` (Agentic Developer Kit)
  - `@google/genai` (Google GenAI SDK)
  - `gemini-2.5-flash-lite` (Fast multi-agent orchestration)
  - `gemini-2.5-flash-image` (High-fidelity image generation)

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- Google Gemini API Key

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/PromptMedia.git
   cd PromptMedia
   ```

2. Install frontend dependencies:
   ```bash
   npm install
   ```

3. Install backend dependencies:
   ```bash
   cd server
   npm install
   ```

4. Set up environment variables:
   Create a `.env` file inside the `server/` directory:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   PORT=3001
   ```

### Running Locally

You'll need two terminal windows to run both the frontend and backend.

**Terminal 1 (Backend):**
```bash
cd server
npm run dev
```

**Terminal 2 (Frontend):**
```bash
npm run dev
```

Visit `http://localhost:5173` to start creating!

## 📦 Deployment (Google Cloud Run)

PromptMedia is configured to be deployed as a unified service on Google Cloud Run.

1. Build the frontend:
   ```bash
   npm run build
   ```
2. Move the `dist` folder into the `server` directory (or ensure `server.js` points to your build output).
3. Deploy the server directory to Cloud Run:
   ```bash
   cd server
   gcloud run deploy promptmedia --source . --allow-unauthenticated
   ```

## 🤝 Acknowledgments

Built with ❤️ for the Google Developer Groups (GDG) Hackathon.
