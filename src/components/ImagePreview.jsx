import React from 'react';
import { Box, Typography, IconButton, Chip } from '@mui/material';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import ContentCopyRoundedIcon from '@mui/icons-material/ContentCopyRounded';

export default function ImagePreview({ drop, onClose }) {
  if (!drop) return null;

  const hasImage = drop.image && drop.mimeType;
  const imageSrc = hasImage ? `data:${drop.mimeType};base64,${drop.image}` : drop.imageUrl ? drop.imageUrl : null;

  return (
    <Box onClick={onClose} sx={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0, 0, 0, 0.85)', backdropFilter: 'blur(20px)',
      zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center',
      p: 3, animation: 'fadeInScale 0.3s ease-out',
    }}>
      <Box onClick={(e) => e.stopPropagation()} sx={{
        maxWidth: 600, width: '100%', maxHeight: '90vh',
        overflow: 'auto', borderRadius: '24px',
        background: 'rgba(255, 255, 255, 0.95)',
        border: '1px solid rgba(245, 158, 11, 0.2)',
        boxShadow: '0 0 60px rgba(245, 158, 11, 0.1)',
      }}>
        {/* Image */}
        {imageSrc ? (
          <img src={imageSrc} alt={drop.caption} style={{
            width: '100%', borderRadius: '24px 24px 0 0', display: 'block',
          }} />
        ) : (
          <Box sx={{
            height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '24px 24px 0 0', fontSize: 64,
          }}>
            🎨
          </Box>
        )}

        {/* Details */}
        <Box sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <Typography variant="caption" sx={{
              color: '#F59E0B', fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase',
            }}>
              ✨ {drop.style}
            </Typography>
            <IconButton onClick={onClose} size="small">
              <CloseRoundedIcon sx={{ color: '#64748B' }} />
            </IconButton>
          </Box>

          {drop.caption && (
            <Typography variant="body1" sx={{ color: '#1E293B', mb: 2, lineHeight: 1.7 }}>
              {drop.caption}
            </Typography>
          )}

          <Box sx={{
            p: 2, borderRadius: '12px', background: 'rgba(245, 158, 11, 0.05)',
            border: '1px solid rgba(245, 158, 11, 0.1)', mb: 2,
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="caption" sx={{ color: '#F59E0B', fontWeight: 600 }}>
                PROMPT
              </Typography>
              <IconButton size="small" onClick={() => navigator.clipboard.writeText(drop.prompt)}>
                <ContentCopyRoundedIcon sx={{ fontSize: 14, color: '#64748B' }} />
              </IconButton>
            </Box>
            <Typography variant="body2" sx={{
              color: '#475569', fontStyle: 'italic', lineHeight: 1.7,
            }}>
              "{drop.prompt}"
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
            {(drop.tags || []).map((tag) => (
              <Chip key={tag} label={`#${tag}`} size="small" sx={{
                height: 24, fontSize: '0.65rem', fontWeight: 600,
                background: 'rgba(245, 158, 11, 0.1)', color: '#F59E0B',
                border: '1px solid rgba(245, 158, 11, 0.15)',
              }} />
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
