import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import BrushRoundedIcon from '@mui/icons-material/BrushRounded';
import DynamicFeedRoundedIcon from '@mui/icons-material/DynamicFeedRounded';
import ExploreRoundedIcon from '@mui/icons-material/ExploreRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';

import CodeRoundedIcon from '@mui/icons-material/CodeRounded';

const navItems = [
  { id: 'create', label: 'Post with AI', icon: <BrushRoundedIcon /> },
  { id: 'feed', label: 'Feed', icon: <DynamicFeedRoundedIcon /> },
  { id: 'explore', label: 'Explore', icon: <ExploreRoundedIcon /> },
  { id: 'profile', label: 'Profile', icon: <PersonRoundedIcon /> },
  { id: 'stack', label: 'Tech Stack', icon: <CodeRoundedIcon /> },
];

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <Box sx={{
      width: { xs: '100%', md: 200 }, height: { xs: 70, md: '100%' },
      display: 'flex', flexDirection: { xs: 'row', md: 'column' },
      alignItems: { xs: 'center', md: 'stretch' }, justifyContent: { xs: 'space-around', md: 'flex-start' },
      py: { xs: 1, md: 4 }, px: { xs: 2, md: 3 }, gap: { xs: 0, md: 2 },
      background: 'rgba(255, 255, 255, 0.85)', backdropFilter: 'blur(20px)',
      borderRight: { md: '1px solid rgba(15, 23, 42, 0.08)' },
      borderTop: { xs: '1px solid rgba(15, 23, 42, 0.08)', md: 'none' },
      position: { xs: 'fixed', md: 'relative' },
      bottom: { xs: 0, md: 'auto' }, left: 0, zIndex: 100, order: { xs: 2, md: 0 },
    }}>
      {/* Logo */}
      <Box sx={{
        display: { xs: 'none', md: 'flex' }, alignItems: 'center',
        justifyContent: 'center', mb: 4, mt: 1,
      }}>
        <Box sx={{
          width: 44, height: 44, borderRadius: '14px',
          background: 'linear-gradient(135deg, #F59E0B, #F43F5E)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 20px rgba(245, 158, 11, 0.3)',
          fontSize: 22,
        }}>
          🎨
        </Box>
      </Box>

      {navItems.map((item) => {
        const isActive = activePage === item.id;
        return (
          <Button
            key={item.id}
            startIcon={item.icon}
            onClick={() => onNavigate(item.id)}
            sx={{
              height: 52, borderRadius: '14px',
              minWidth: { xs: 52, md: 'auto' },
              justifyContent: { xs: 'center', md: 'flex-start' },
              color: isActive ? '#F59E0B' : '#64748B',
              background: isActive ? 'rgba(245, 158, 11, 0.12)' : 'transparent',
              border: isActive ? '1px solid rgba(245, 158, 11, 0.2)' : '1px solid transparent',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              px: { xs: 0, md: 2 },
              '& .MuiButton-startIcon': { margin: { xs: 0, md: 'inherit' } },
              '&:hover': {
                background: isActive ? 'rgba(245, 158, 11, 0.15)' : 'rgba(15, 23, 42, 0.04)',
                color: isActive ? '#F59E0B' : '#475569',
                transform: 'scale(1.02)',
              },
              '& .MuiSvgIcon-root': { fontSize: 24 },
            }}
          >
            <Box sx={{ display: { xs: 'none', md: 'block' }, fontWeight: 600 }}>
              {item.label}
            </Box>
          </Button>
        );
      })}

      <Box sx={{ flex: 1, display: { xs: 'none', md: 'block' } }} />

      <Typography variant="caption" sx={{
        display: { xs: 'none', md: 'block' }, color: '#94A3B8', fontSize: '0.65rem',
        mb: 2, textAlign: 'center', letterSpacing: 2, mt: 'auto',
      }}>
        PromptMedia v1.0
      </Typography>
    </Box>
  );
}
