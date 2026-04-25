import React from 'react';
import { Box, Typography } from '@mui/material';

export default function ConversationBubble({ role, text, agent, agentEmoji, agentColor, timestamp }) {
  const isUser = role === 'user';

  return (
    <Box sx={{
      display: 'flex', flexDirection: 'column',
      alignItems: isUser ? 'flex-end' : 'flex-start',
      animation: 'fadeInUp 0.3s ease-out',
    }}>
      {/* Agent label */}
      {!isUser && agent && (
        <Typography variant="caption" sx={{
          color: agentColor || '#F59E0B', fontWeight: 600,
          fontSize: '0.65rem', letterSpacing: 0.5, ml: 1, mb: 0.3,
        }}>
          {agentEmoji} {agent}
        </Typography>
      )}

      {/* Bubble */}
      <Box sx={{
        maxWidth: '85%', p: 1.5, borderRadius: isUser ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
        background: isUser
          ? 'linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(244, 63, 94, 0.1))'
          : 'rgba(255, 255, 255, 0.6)',
        border: `1px solid ${isUser ? 'rgba(245, 158, 11, 0.2)' : 'rgba(148, 163, 184, 0.08)'}`,
        backdropFilter: 'blur(10px)',
      }}>
        <Typography variant="body2" sx={{ color: '#1E293B', lineHeight: 1.6, fontSize: '0.875rem' }}>
          {text}
        </Typography>
      </Box>

      {/* Timestamp */}
      {timestamp && (
        <Typography variant="caption" sx={{
          color: '#475569', fontSize: '0.6rem', mt: 0.3,
          mx: 1,
        }}>
          {new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </Typography>
      )}
    </Box>
  );
}
