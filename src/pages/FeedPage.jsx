import React, { useState, useMemo } from 'react';
import { Box, Typography } from '@mui/material';
import PromptCard from '../components/PromptCard';
import FilterChips from '../components/FilterChips';
import ImagePreview from '../components/ImagePreview';
import { getDropsByCategory } from '../services/dropStore';

export default function FeedPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [previewDrop, setPreviewDrop] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const drops = useMemo(() => getDropsByCategory(activeFilter), [activeFilter, refreshKey]);

  // Vary card heights for masonry feel
  const getCardHeight = (index) => {
    const heights = [280, 320, 260, 340, 300, 280, 360, 290];
    return heights[index % heights.length];
  };

  return (
    <Box sx={{ height: '100%', overflow: 'auto', pb: { xs: 12, md: 4 } }}>
      {/* Header */}
      <Box sx={{ px: { xs: 2, md: 4 }, pt: { xs: 2, md: 4 }, pb: 2 }}>
        <Typography variant="h3" sx={{
          fontWeight: 700, mb: 0.5, animation: 'fadeInUp 0.5s ease-out',
          background: 'linear-gradient(135deg, #F59E0B, #F43F5E)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>
          Feed
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
          Discover AI art. Tap any card to flip and reveal the prompt.
        </Typography>
        <FilterChips activeFilter={activeFilter} onFilterChange={setActiveFilter} />
      </Box>

      {/* Masonry Grid */}
      <Box sx={{ px: { xs: 2, md: 4 } }}>
        {drops.length === 0 ? (
          <Box sx={{
            textAlign: 'center', py: 8,
            animation: 'fadeInUp 0.5s ease-out',
          }}>
            <Typography sx={{ fontSize: 48, mb: 2 }}>🎨</Typography>
            <Typography variant="h5" sx={{ color: '#64748B', mb: 1 }}>No drops yet</Typography>
            <Typography variant="body2" sx={{ color: '#475569' }}>
              Go to Create and speak your first prompt!
            </Typography>
          </Box>
        ) : (
          <Box className="masonry-grid">
            {drops.map((drop, i) => (
              <Box
                key={drop.id}
                className="masonry-item"
                sx={{ animation: `fadeInUp ${0.3 + i * 0.1}s ease-out` }}
              >
                <PromptCard
                  drop={drop}
                  height={getCardHeight(i)}
                  onPreview={() => setPreviewDrop(drop)}
                />
              </Box>
            ))}
          </Box>
        )}
      </Box>

      {/* Image Preview Overlay */}
      {previewDrop && (
        <ImagePreview drop={previewDrop} onClose={() => setPreviewDrop(null)} />
      )}
    </Box>
  );
}
