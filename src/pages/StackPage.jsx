import React from 'react';
import { Box, Typography, Grid, Chip } from '@mui/material';
import StorageRoundedIcon from '@mui/icons-material/StorageRounded';
import RecordVoiceOverRoundedIcon from '@mui/icons-material/RecordVoiceOverRounded';
import AutoFixHighRoundedIcon from '@mui/icons-material/AutoFixHighRounded';
import ColorLensRoundedIcon from '@mui/icons-material/ColorLensRounded';
import GlassCard from '../components/GlassCard';

export default function StackPage() {
  const stackItems = [
    {
      title: 'Voice-First UX', icon: <RecordVoiceOverRoundedIcon />, color: '#F59E0B',
      desc: 'Web Speech API for completely hands-free, zero-typing prompt creation. Talk naturally to the orb.',
      tags: ['Web Speech API', 'Audio Context', 'Animations']
    },
    {
      title: 'Google ADK Multi-Agent', icon: <StorageRoundedIcon />, color: '#6366F1',
      desc: 'Powered by @google/adk. A routing agent coordinates 3 distinct specialists (Refiner, Captioner, Curator) to refine raw spoken ideas.',
      tags: ['@google/adk', 'Agent Routing', 'gemini-2.5-flash-lite']
    },
    {
      title: 'Gemini Image Generation', icon: <AutoFixHighRoundedIcon />, color: '#F43F5E',
      desc: 'Direct integration with Gemini 2.5 Flash Image to render stunning, diverse AI art from the refined prompts.',
      tags: ['@google/genai', 'gemini-2.5-flash-image']
    },
    {
      title: 'Glassmorphic Frontend', icon: <ColorLensRoundedIcon />, color: '#10B981',
      desc: 'React + MUI 9 + Vite. Features 3D flipping CSS cards, masonry layouts, and a dynamic creative light-mode aesthetic.',
      tags: ['React 19', 'MUI', 'Vite', 'CSS 3D']
    }
  ];

  return (
    <Box sx={{ height: '100%', overflow: 'auto', p: { xs: 2, md: 4 }, pb: { xs: 12, md: 4 } }}>
      <Box sx={{ mb: 4, animation: 'fadeInUp 0.5s ease-out', maxWidth: 800 }}>
        <Typography variant="h3" sx={{
          fontWeight: 700, mb: 1,
          background: 'linear-gradient(135deg, #06B6D4, #3B82F6)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>
          How it's Built
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
          PromptMedia is built as part of the GDG Hyderabad Challenge 2 (Enhancing User Experiences & Building Social Media). 
          It demonstrates a radically new voice-first UX using a cutting-edge Google tech stack.
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {stackItems.map((item, i) => (
          <Grid size={{ xs: 12, md: 6 }} key={item.title}>
            <GlassCard sx={{ height: '100%', animation: `fadeInUp ${0.3 + i * 0.1}s ease-out` }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Box sx={{
                  width: 48, height: 48, borderRadius: '14px',
                  background: `${item.color}15`, color: item.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {item.icon}
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 600, color: '#1E293B' }}>
                  {item.title}
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ color: '#475569', mb: 3, lineHeight: 1.7 }}>
                {item.desc}
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {item.tags.map(tag => (
                  <Chip key={tag} label={tag} size="small" sx={{
                    height: 24, fontSize: '0.65rem', fontWeight: 600,
                    background: `${item.color}10`, color: item.color,
                    border: `1px solid ${item.color}20`,
                  }} />
                ))}
              </Box>
            </GlassCard>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
