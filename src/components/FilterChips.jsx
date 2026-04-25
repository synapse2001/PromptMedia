import React from 'react';
import { Box, Chip } from '@mui/material';
import { getCategories } from '../services/dropStore';

export default function FilterChips({ activeFilter, onFilterChange }) {
  const categories = getCategories();

  return (
    <Box sx={{
      display: 'flex', gap: 1, overflowX: 'auto', pb: 1,
      '&::-webkit-scrollbar': { height: 0 },
      scrollbarWidth: 'none',
    }}>
      {categories.map((cat) => {
        const isActive = activeFilter === cat.id;
        return (
          <Chip
            key={cat.id}
            label={`${cat.emoji} ${cat.name}`}
            onClick={() => onFilterChange(cat.id)}
            sx={{
              height: 34, fontSize: '0.75rem', fontWeight: 600,
              flexShrink: 0, cursor: 'pointer',
              background: isActive ? `${cat.color}20` : 'rgba(255, 255, 255, 0.8)',
              color: isActive ? cat.color : '#475569',
              border: `1px solid ${isActive ? `${cat.color}40` : 'rgba(15, 23, 42, 0.1)'}`,
              transition: 'all 0.3s ease',
              '&:hover': {
                background: `${cat.color}15`,
                color: cat.color,
                borderColor: `${cat.color}30`,
                transform: 'translateY(-1px)',
              },
            }}
          />
        );
      })}
    </Box>
  );
}
