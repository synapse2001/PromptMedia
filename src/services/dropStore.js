// Drop Store — localStorage-based store for generated art drops
const DROPS_KEY = 'promptmedia_drops';
const PROFILE_KEY = 'promptmedia_profile';

// ─── Mock Feed Data (pre-populated for demo) ─────────────
const MOCK_DROPS = [
  {
    id: 'mock-1', prompt: 'A lonely astronaut sitting on Saturn\'s rings, painting Earth from memory, surrealist style with cosmic colors',
    caption: 'Sometimes the best view comes from the farthest distance ✨', tags: ['surreal', 'space', 'aiart', 'cosmic', 'loneliness'],
    style: 'Surreal', category: 'deep-thoughts', likes: 142, views: 1893,
    timestamp: new Date(Date.now() - 3600000 * 2).toISOString(), image: null, mimeType: null, imageUrl: '/images/mock1.jpg'
  },
  {
    id: 'mock-2', prompt: 'Neon-lit Tokyo alley in heavy rain, cyberpunk aesthetic, holographic signs reflecting in puddles, a lone figure with an umbrella',
    caption: 'Lost in the neon glow of tomorrow 🌃', tags: ['cyberpunk', 'neon', 'tokyo', 'rain', 'aiart'],
    style: 'Cyberpunk', category: 'cyberpunk', likes: 256, views: 3201,
    timestamp: new Date(Date.now() - 3600000 * 5).toISOString(), image: null, mimeType: null, imageUrl: '/images/mock2.jpg'
  },
  {
    id: 'mock-3', prompt: 'A library where books transform into butterflies and fly through shafts of golden sunlight, watercolor painting style',
    caption: 'Every story deserves wings 🦋📚', tags: ['watercolor', 'fantasy', 'books', 'magical', 'aiart'],
    style: 'Watercolor', category: 'fantasy', likes: 89, views: 1247,
    timestamp: new Date(Date.now() - 3600000 * 8).toISOString(), image: null, mimeType: null, imageUrl: '/images/mock3.jpg'
  },
  {
    id: 'mock-4', prompt: 'Abstract geometric explosion of emotions — joy as golden triangles, sadness as blue circles, anger as red shards, all intersecting',
    caption: 'Feelings don\'t fit in boxes. Sometimes they\'re triangles. 🔺', tags: ['abstract', 'emotions', 'geometric', 'colorful', 'aiart'],
    style: 'Abstract', category: 'abstract', likes: 178, views: 2456,
    timestamp: new Date(Date.now() - 3600000 * 12).toISOString(), image: null, mimeType: null, imageUrl: '/images/mock4.jpg'
  },
  {
    id: 'mock-5', prompt: 'A single wilting flower growing through a crack in a vast concrete desert, minimal composition, dramatic side lighting',
    caption: 'Resilience needs no audience 🌸', tags: ['minimal', 'resilience', 'nature', 'deepthoughts', 'aiart'],
    style: 'Minimal', category: 'deep-thoughts', likes: 312, views: 4102,
    timestamp: new Date(Date.now() - 3600000 * 18).toISOString(), image: null, mimeType: null, imageUrl: '/images/mock5.jpg'
  },
  {
    id: 'mock-6', prompt: 'An ancient tree whose roots extend into outer space, branches made of galaxies and nebulae, photorealistic rendering',
    caption: 'We are all rooted in stardust 🌌🌳', tags: ['photorealistic', 'cosmic', 'nature', 'fantasy', 'aiart'],
    style: 'Photorealistic', category: 'fantasy', likes: 203, views: 2890,
    timestamp: new Date(Date.now() - 3600000 * 24).toISOString(), image: null, mimeType: null, imageUrl: '/images/mock6.jpg'
  },
];

const CATEGORIES = [
  { id: 'all', name: 'All', emoji: '✨', color: '#F59E0B' },
  { id: 'abstract', name: 'Abstract', emoji: '🔶', color: '#F43F5E' },
  { id: 'surreal', name: 'Surreal', emoji: '🌀', color: '#8B5CF6' },
  { id: 'cyberpunk', name: 'Cyberpunk', emoji: '🌃', color: '#06B6D4' },
  { id: 'minimal', name: 'Minimal', emoji: '◻️', color: '#94A3B8' },
  { id: 'deep-thoughts', name: 'Deep Thoughts', emoji: '🧠', color: '#6366F1' },
  { id: 'fantasy', name: 'Fantasy', emoji: '🔮', color: '#A855F7' },
  { id: 'watercolor', name: 'Watercolor', emoji: '🎨', color: '#10B981' },
  { id: 'photorealistic', name: 'Photo Real', emoji: '📷', color: '#F59E0B' },
];

function getDrops() {
  try {
    const raw = localStorage.getItem(DROPS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

function saveDrops(drops) {
  localStorage.setItem(DROPS_KEY, JSON.stringify(drops));
}

export function getAllDrops() {
  const userDrops = getDrops();
  return [...userDrops, ...MOCK_DROPS].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
}

export function getUserDrops() {
  return getDrops().sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
}

export function addDrop({ prompt, caption, tags, style, category, image, mimeType }) {
  const drops = getDrops();
  const newDrop = {
    id: `drop-${Date.now()}`, prompt, caption: caption || '', tags: tags || [],
    style: style || 'Auto', category: category || 'abstract',
    likes: 0, views: Math.floor(Math.random() * 50) + 10,
    timestamp: new Date().toISOString(), image, mimeType, isOwn: true,
  };
  drops.unshift(newDrop);
  saveDrops(drops);
  return newDrop;
}

export function getCategories() { return CATEGORIES; }

export function getDropsByCategory(categoryId) {
  if (categoryId === 'all') return getAllDrops();
  return getAllDrops().filter(d => d.category === categoryId);
}

export function getProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    return raw ? JSON.parse(raw) : { preferredStyle: 'auto', totalDrops: 0, favoriteStyles: [] };
  } catch { return { preferredStyle: 'auto', totalDrops: 0, favoriteStyles: [] }; }
}

export function updateProfile(updates) {
  const profile = getProfile();
  const updated = { ...profile, ...updates };
  localStorage.setItem(PROFILE_KEY, JSON.stringify(updated));
  return updated;
}

export function getTrendingPrompts() {
  return [
    { prompt: 'A clock melting into a river of time', style: 'Surreal', uses: 89 },
    { prompt: 'Neon jellyfish floating through a city skyline', style: 'Cyberpunk', uses: 134 },
    { prompt: 'A door opening to reveal an entire universe', style: 'Fantasy', uses: 76 },
    { prompt: 'Human emotions as abstract weather patterns', style: 'Abstract', uses: 112 },
    { prompt: 'A vintage photograph coming to life in color', style: 'Photorealistic', uses: 67 },
    { prompt: 'An orchestra of flowers playing music of light', style: 'Watercolor', uses: 91 },
  ];
}
