import React from 'react';
import { Box, Typography, Chip, Grid } from '@mui/material';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import GlassCard from '../components/GlassCard';
import { getCategories, getTrendingPrompts } from '../services/dropStore';

export default function ExplorePage({ onNavigateToCreate }) {
  const categories = getCategories().filter(c => c.id !== 'all');
  const trending = getTrendingPrompts();

  return (
    <Box sx={{ height: '100%', overflow: 'auto', p: { xs: 2, md: 4 }, pb: { xs: 12, md: 4 } }}>
      {/* Header */}
      <Box sx={{ mb: 4, animation: 'fadeInUp 0.5s ease-out' }}>
        <Typography variant="h3" sx={{
          fontWeight: 700, mb: 0.5,
          background: 'linear-gradient(135deg, #6366F1, #06B6D4)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>
          Explore
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Discover styles, trending prompts, and creative inspiration.
        </Typography>
      </Box>

      {/* Style Categories */}
      <Typography variant="h5" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
        <AutoAwesomeRoundedIcon sx={{ color: '#F59E0B' }} />
        Art Styles
      </Typography>
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {categories.map((cat, i) => (
          <Grid size={{ xs: 6, sm: 4, md: 3 }} key={cat.id}>
            <GlassCard sx={{
              textAlign: 'center', cursor: 'pointer', p: 2.5,
              animation: `fadeInUp ${0.3 + i * 0.08}s ease-out`,
              '&:hover': {
                borderColor: `${cat.color}40`,
                boxShadow: `0 0 30px ${cat.color}20`,
              },
            }}>
              <Typography sx={{ fontSize: 36, mb: 1 }}>{cat.emoji}</Typography>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>{cat.name}</Typography>
              <Typography variant="caption" sx={{ color: '#64748B' }}>
                Tap to explore
              </Typography>
            </GlassCard>
          </Grid>
        ))}
      </Grid>

      {/* Trending Prompts */}
      <Typography variant="h5" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
        <TrendingUpRoundedIcon sx={{ color: '#F43F5E' }} />
        Trending Prompts
      </Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {trending.map((item, i) => (
          <GlassCard
            key={i}
            sx={{
              display: 'flex', alignItems: 'center', gap: 2, p: 2,
              cursor: 'pointer', animation: `fadeInUp ${0.5 + i * 0.1}s ease-out`,
              '&:hover': { borderColor: 'rgba(244, 63, 94, 0.3)' },
            }}
            onClick={() => onNavigateToCreate && onNavigateToCreate()}
          >
            <Box sx={{
              width: 40, height: 40, borderRadius: '12px',
              background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.2), rgba(244, 63, 94, 0.2))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <Typography sx={{ fontWeight: 700, color: '#F59E0B' }}>#{i + 1}</Typography>
            </Box>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography variant="body2" sx={{
                color: '#334155', fontStyle: 'italic',
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              }}>
                "{item.prompt}"
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, mt: 0.5, alignItems: 'center' }}>
                <Chip label={item.style} size="small" sx={{
                  height: 20, fontSize: '0.6rem', fontWeight: 600,
                  background: 'rgba(99, 102, 241, 0.1)', color: '#818CF8',
                  border: '1px solid rgba(99, 102, 241, 0.15)',
                }} />
                <Typography variant="caption" sx={{ color: '#64748B', fontSize: '0.6rem' }}>
                  {item.uses} uses
                </Typography>
              </Box>
            </Box>
          </GlassCard>
        ))}
      </Box>
    </Box>
  );
}
