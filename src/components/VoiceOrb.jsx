import React, { useMemo } from 'react';
import { Box, Typography } from '@mui/material';

export default function VoiceOrb({ state = 'idle', agentColor = '#F59E0B', onClick }) {
  const colors = useMemo(() => ({
    primary: agentColor,
    glow: `${agentColor}40`,
    ring: `${agentColor}30`,
  }), [agentColor]);

  return (
    <Box
      onClick={onClick}
      sx={{
        position: 'relative', width: 200, height: 200,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer', userSelect: 'none',
        '&:hover .orb-core': { transform: state === 'idle' ? 'scale(1.08)' : undefined },
      }}
    >
      {/* Outer glow rings */}
      {[200, 170].map((size, i) => (
        <Box key={size} sx={{
          position: 'absolute', width: size, height: size, borderRadius: '50%',
          border: `1px solid ${colors.ring}`,
          animation: state === 'listening' ? `orbPulse 2s ease-out infinite ${i * 0.5}s` : 'none',
          opacity: state === 'listening' ? 1 : 0,
        }} />
      ))}

      {/* Rotating ring for processing */}
      <Box sx={{
        position: 'absolute', width: 160, height: 160, borderRadius: '50%',
        border: (state === 'processing' || state === 'generating') ? `2px dashed ${colors.primary}` : 'none',
        animation: (state === 'processing' || state === 'generating') ? 'orbRotate 3s linear infinite' : 'none',
        opacity: (state === 'processing' || state === 'generating') ? 0.6 : 0,
        transition: 'opacity 0.3s ease',
      }} />

      {/* Ambient glow */}
      <Box sx={{
        position: 'absolute', width: 140, height: 140, borderRadius: '50%',
        background: `radial-gradient(circle, ${colors.glow} 0%, transparent 70%)`,
        filter: 'blur(20px)',
        animation: state === 'idle' ? 'orbBreathe 4s ease-in-out infinite'
          : state === 'speaking' ? 'orbBreathe 1s ease-in-out infinite'
          : state === 'generating' ? 'orbBreathe 0.8s ease-in-out infinite'
          : 'none',
      }} />

      {/* Core orb */}
      <Box className="orb-core" sx={{
        position: 'relative', width: 120, height: 120, borderRadius: '50%',
        background: state === 'generating'
          ? `conic-gradient(from 0deg, ${colors.primary}90, #F43F5E90, #6366F190, ${colors.primary}90)`
          : `radial-gradient(circle at 35% 35%, ${colors.primary}90, ${colors.primary}40 60%, ${colors.primary}10)`,
        boxShadow: `0 0 40px ${colors.glow}, inset 0 0 40px ${colors.glow}, 0 0 80px ${colors.primary}20`,
        border: `1px solid ${colors.primary}50`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        animation: state === 'idle' ? 'orbBreathe 4s ease-in-out infinite'
          : state === 'speaking' ? 'orbBreathe 1s ease-in-out infinite'
          : state === 'generating' ? 'orbRotate 4s linear infinite'
          : 'none',
        transform: state === 'listening' ? 'scale(1.1)' : 'scale(1)',
      }}>
        {/* Speaking waveform */}
        {state === 'speaking' && (
          <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center', height: 40 }}>
            {[0, 1, 2, 3, 4].map((i) => (
              <Box key={i} sx={{
                width: 4, borderRadius: 2, background: '#fff',
                animation: `waveform 0.8s ease-in-out ${i * 0.15}s infinite alternate`,
              }} />
            ))}
          </Box>
        )}

        {/* Idle/listening mic */}
        {(state === 'idle' || state === 'listening') && (
          <Box sx={{
            fontSize: 36, color: '#fff', opacity: 0.9,
            animation: state === 'listening' ? 'orbBreathe 1.5s ease-in-out infinite' : 'none',
          }}>
            🎙️
          </Box>
        )}

        {/* Processing dots */}
        {state === 'processing' && (
          <Box sx={{ display: 'flex', gap: 1 }}>
            {[0, 1, 2].map((i) => (
              <Box key={i} sx={{
                width: 8, height: 8, borderRadius: '50%', background: '#fff',
                animation: `orbBreathe 1.2s ease-in-out ${i * 0.3}s infinite`,
              }} />
            ))}
          </Box>
        )}

        {/* Generating sparkle */}
        {state === 'generating' && (
          <Box sx={{ fontSize: 36, color: '#fff' }}>🎨</Box>
        )}
      </Box>

      {/* State label */}
      <Typography variant="caption" sx={{
        position: 'absolute', bottom: -8, color: colors.primary,
        fontWeight: 600, letterSpacing: 2, textTransform: 'uppercase', fontSize: '0.7rem', opacity: 0.8,
      }}>
        {state === 'idle' && 'Tap to speak'}
        {state === 'listening' && 'Listening...'}
        {state === 'processing' && 'Refining...'}
        {state === 'generating' && 'Creating art...'}
        {state === 'speaking' && 'Speaking...'}
      </Typography>
    </Box>
  );
}
