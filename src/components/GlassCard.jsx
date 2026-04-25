import React from 'react';
import { Box } from '@mui/material';

export default function GlassCard({ children, glow, sx, ...props }) {
  return (
    <Box
      sx={{
        background: 'rgba(255, 255, 255, 0.6)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(15, 23, 42, 0.1)',
        borderRadius: '20px',
        p: 3,
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        boxShadow: glow ? '0 0 40px rgba(245, 158, 11, 0.1)' : '0 8px 32px rgba(0, 0, 0, 0.05)',
        '&:hover': {
          borderColor: 'rgba(245, 158, 11, 0.2)',
          boxShadow: '0 0 40px rgba(245, 158, 11, 0.15)',
          transform: 'translateY(-2px)',
        },
        ...sx,
      }}
      {...props}
    >
      {children}
    </Box>
  );
}
