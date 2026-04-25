import React, { useMemo } from 'react';
import { Box, Typography, Grid, Chip } from '@mui/material';
import BrushRoundedIcon from '@mui/icons-material/BrushRounded';
import ImageRoundedIcon from '@mui/icons-material/ImageRounded';
import TagRoundedIcon from '@mui/icons-material/TagRounded';
import GlassCard from '../components/GlassCard';
import PromptCard from '../components/PromptCard';
import { getUserDrops, getProfile } from '../services/dropStore';

export default function ProfilePage() {
  const drops = useMemo(() => getUserDrops(), []);
  const profile = useMemo(() => getProfile(), []);

  const stats = [
    { label: 'Drops', value: drops.length, icon: <ImageRoundedIcon />, color: '#F59E0B' },
    { label: 'Styles Used', value: new Set(drops.map(d => d.style)).size || 0, icon: <BrushRoundedIcon />, color: '#F43F5E' },
    { label: 'Tags Created', value: drops.reduce((sum, d) => sum + (d.tags?.length || 0), 0), icon: <TagRoundedIcon />, color: '#6366F1' },
  ];

  return (
    <Box sx={{ height: '100%', overflow: 'auto', p: { xs: 2, md: 4 }, pb: { xs: 12, md: 4 } }}>
      {/* Header */}
      <Box sx={{ mb: 4, animation: 'fadeInUp 0.5s ease-out' }}>
        <Typography variant="h3" sx={{
          fontWeight: 700, mb: 0.5,
          background: 'linear-gradient(135deg, #F59E0B, #F43F5E)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>
          Your Profile
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Your creative journey at a glance.
        </Typography>
      </Box>

      {/* Stats */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {stats.map((stat, i) => (
          <Grid size={{ xs: 4 }} key={stat.label}>
            <GlassCard sx={{
              textAlign: 'center', p: 2,
              animation: `fadeInUp ${0.4 + i * 0.1}s ease-out`,
            }}>
              <Box sx={{ color: stat.color, mb: 1 }}>{stat.icon}</Box>
              <Typography variant="h4" sx={{ fontWeight: 800, color: stat.color }}>
                {stat.value}
              </Typography>
              <Typography variant="caption" sx={{ color: '#64748B' }}>
                {stat.label}
              </Typography>
            </GlassCard>
          </Grid>
        ))}
      </Grid>

      {/* Preferences */}
      <GlassCard sx={{ mb: 4, animation: 'fadeInUp 0.7s ease-out' }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Preferences</Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {['Abstract', 'Surreal', 'Cyberpunk', 'Minimal', 'Fantasy', 'Watercolor'].map((style) => (
            <Chip key={style} label={style} variant="outlined" sx={{
              color: '#475569', borderColor: 'rgba(15, 23, 42, 0.2)',
              '&:hover': { borderColor: '#F59E0B', color: '#F59E0B' },
            }} />
          ))}
        </Box>
      </GlassCard>

      {/* Your Drops */}
      <Typography variant="h5" sx={{ mb: 2 }}>Your Drops</Typography>
      {drops.length === 0 ? (
        <GlassCard sx={{ textAlign: 'center', py: 4 }}>
          <Typography sx={{ fontSize: 36, mb: 1 }}>🎤</Typography>
          <Typography variant="body2" sx={{ color: '#64748B' }}>
            No drops yet. Go create your first AI art piece!
          </Typography>
        </GlassCard>
      ) : (
        <Box className="masonry-grid">
          {drops.map((drop, i) => (
            <Box key={drop.id} className="masonry-item" sx={{ animation: `fadeInUp ${0.3 + i * 0.1}s ease-out` }}>
              <PromptCard drop={drop} height={260} />
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}
