import React, { useState } from 'react';
import { Box, Typography, Chip, IconButton } from '@mui/material';
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded';
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import FlipRoundedIcon from '@mui/icons-material/FlipRounded';
import ContentCopyRoundedIcon from '@mui/icons-material/ContentCopyRounded';

// Placeholder gradient backgrounds when no image is available
const PLACEHOLDER_GRADIENTS = [
  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
  'linear-gradient(135deg, #fccb90 0%, #d57eeb 100%)',
  'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)',
];

function getGradient(id) {
  const hash = id.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  return PLACEHOLDER_GRADIENTS[hash % PLACEHOLDER_GRADIENTS.length];
}

export default function PromptCard({ drop, onPreview, height = 280 }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [liked, setLiked] = useState(false);

  const hasImage = drop.image && drop.mimeType;
  const imageSrc = hasImage ? `data:${drop.mimeType};base64,${drop.image}` : drop.imageUrl ? drop.imageUrl : null;

  const handleFlip = (e) => {
    e.stopPropagation();
    setIsFlipped(!isFlipped);
  };

  const handleLike = (e) => {
    e.stopPropagation();
    setLiked(!liked);
  };

  const handleCopyPrompt = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(drop.prompt);
  };

  return (
    <Box
      className={`flip-card ${isFlipped ? 'flipped' : ''}`}
      onClick={handleFlip}
      sx={{ height, width: '100%', cursor: 'pointer' }}
    >
      <Box className="flip-card-inner" sx={{ height: '100%' }}>
        {/* ── FRONT: Image ── */}
        <Box className="flip-card-front" sx={{
          height: '100%', display: 'flex', flexDirection: 'column',
          background: imageSrc ? 'transparent' : getGradient(drop.id),
          border: '1px solid rgba(148, 163, 184, 0.1)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
          transition: 'box-shadow 0.3s ease',
          '&:hover': { boxShadow: '0 12px 48px rgba(245, 158, 11, 0.15)' },
        }}>
          {/* Image or gradient placeholder */}
          <Box sx={{
            flex: 1, position: 'relative', overflow: 'hidden',
            borderRadius: '20px 20px 0 0',
          }}>
            {imageSrc ? (
              <img src={imageSrc} alt={drop.caption} style={{
                width: '100%', height: '100%', objectFit: 'cover',
              }} />
            ) : (
              <Box sx={{
                width: '100%', height: '100%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: getGradient(drop.id),
              }}>
                <Typography sx={{ fontSize: 48, opacity: 0.6 }}>🎨</Typography>
              </Box>
            )}

            {/* Flip indicator */}
            <Box sx={{
              position: 'absolute', top: 8, right: 8,
              background: 'rgba(255,255,255,0.7)', borderRadius: '50%',
              width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center',
              backdropFilter: 'blur(10px)', border: '1px solid rgba(15, 23, 42, 0.1)',
            }}>
              <FlipRoundedIcon sx={{ fontSize: 16, color: '#475569' }} />
            </Box>

            {/* Style badge */}
            <Box sx={{
              position: 'absolute', top: 8, left: 8,
              background: 'rgba(255,255,255,0.7)', borderRadius: '10px',
              px: 1, py: 0.3, backdropFilter: 'blur(10px)',
              border: '1px solid rgba(15, 23, 42, 0.1)',
            }}>
              <Typography variant="caption" sx={{ color: '#F59E0B', fontWeight: 600, fontSize: '0.6rem', letterSpacing: 0.5 }}>
                {drop.style}
              </Typography>
            </Box>
          </Box>

          {/* Bottom bar */}
          <Box sx={{
            p: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            background: 'rgba(255, 255, 255, 0.9)', borderRadius: '0 0 20px 20px',
          }}>
            <Typography variant="caption" sx={{
              color: '#475569', fontSize: '0.7rem', overflow: 'hidden',
              textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1, mr: 1,
            }}>
              {drop.caption || drop.prompt.substring(0, 40) + '...'}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexShrink: 0 }}>
              <IconButton size="small" onClick={handleLike} sx={{ p: 0.3 }}>
                {liked ? (
                  <FavoriteRoundedIcon sx={{ fontSize: 14, color: '#F43F5E' }} />
                ) : (
                  <FavoriteBorderRoundedIcon sx={{ fontSize: 14, color: '#64748B' }} />
                )}
              </IconButton>
              <Typography variant="caption" sx={{ color: '#64748B', fontSize: '0.6rem' }}>
                {(drop.likes || 0) + (liked ? 1 : 0)}
              </Typography>
              <VisibilityRoundedIcon sx={{ fontSize: 12, color: '#475569', ml: 0.5 }} />
              <Typography variant="caption" sx={{ color: '#64748B', fontSize: '0.6rem' }}>
                {drop.views || 0}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* ── BACK: Prompt Reveal ── */}
        <Box className="flip-card-back" sx={{
          height: '100%', display: 'flex', flexDirection: 'column',
          background: 'rgba(255, 255, 255, 0.95)', border: '1px solid rgba(245, 158, 11, 0.2)',
          boxShadow: '0 0 30px rgba(245, 158, 11, 0.1)',
          p: 2,
        }}>
          {/* Header */}
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
            <Typography variant="caption" sx={{
              color: '#F59E0B', fontWeight: 700, fontSize: '0.65rem',
              letterSpacing: 2, textTransform: 'uppercase',
            }}>
              ✨ The Prompt
            </Typography>
            <IconButton size="small" onClick={handleCopyPrompt} sx={{ p: 0.3 }}>
              <ContentCopyRoundedIcon sx={{ fontSize: 14, color: '#64748B' }} />
            </IconButton>
          </Box>

          {/* Prompt text */}
          <Typography variant="body2" sx={{
            color: '#334155', lineHeight: 1.7, flex: 1, overflow: 'auto',
            fontSize: '0.8rem', fontStyle: 'italic',
            borderLeft: '2px solid rgba(245, 158, 11, 0.3)', pl: 1.5,
          }}>
            "{drop.prompt}"
          </Typography>

          {/* Tags */}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mt: 1.5 }}>
            {(drop.tags || []).slice(0, 4).map((tag) => (
              <Chip key={tag} label={`#${tag}`} size="small" sx={{
                height: 22, fontSize: '0.6rem', fontWeight: 600,
                background: 'rgba(245, 158, 11, 0.1)', color: '#F59E0B',
                border: '1px solid rgba(245, 158, 11, 0.15)',
              }} />
            ))}
          </Box>

          {/* Timestamp */}
          <Typography variant="caption" sx={{ color: '#475569', fontSize: '0.6rem', mt: 1, textAlign: 'right' }}>
            {new Date(drop.timestamp).toLocaleDateString()} · {drop.style}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
