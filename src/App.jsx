import React, { useState } from 'react';
import { Box } from '@mui/material';
import Sidebar from './components/Sidebar';
import CreatePage from './pages/CreatePage';
import FeedPage from './pages/FeedPage';
import ExplorePage from './pages/ExplorePage';
import ProfilePage from './pages/ProfilePage';
import StackPage from './pages/StackPage';
import { Dialog, DialogContent, Typography, Button } from '@mui/material';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';

export default function App() {
  const [activePage, setActivePage] = useState('feed');
  const [showFlyer, setShowFlyer] = useState(() => {
    return !localStorage.getItem('promptmedia_flyer_seen');
  });

  const handleCloseFlyer = () => {
    localStorage.setItem('promptmedia_flyer_seen', 'true');
    setShowFlyer(false);
  };

  const renderPage = () => {
    switch (activePage) {
      case 'create': return <CreatePage onNavigateToFeed={() => setActivePage('feed')} />;
      case 'feed': return <FeedPage />;
      case 'explore': return <ExplorePage onNavigateToCreate={() => setActivePage('create')} />;
      case 'profile': return <ProfilePage />;
      case 'stack': return <StackPage />;
      default: return <FeedPage />;
    }
  };

  return (
    <Box sx={{
      display: 'flex', flexDirection: { xs: 'column', md: 'row' },
      height: '100vh', width: '100vw', overflow: 'hidden',
      position: 'relative', zIndex: 1,
    }}>
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
      <Box component="main" sx={{
        flex: 1, overflow: 'hidden',
        height: { xs: 'calc(100vh - 70px)', md: '100vh' },
      }}>
        {renderPage()}
      </Box>

      {/* Demo Flyer Modal */}
      <Dialog 
        open={showFlyer} 
        onClose={handleCloseFlyer}
        PaperProps={{
          sx: {
            borderRadius: '24px', p: 1, background: 'rgba(255,255,255,0.95)',
            backdropFilter: 'blur(20px)', border: '1px solid rgba(15, 23, 42, 0.1)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.1)'
          }
        }}
      >
        <DialogContent sx={{ textAlign: 'center', p: 4 }}>
          <Box sx={{ 
            width: 64, height: 64, borderRadius: '16px', margin: '0 auto 24px',
            background: 'linear-gradient(135deg, #F59E0B, #F43F5E)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 8px 24px rgba(245, 158, 11, 0.3)'
          }}>
            <Typography sx={{ fontSize: 32 }}>🎨</Typography>
          </Box>
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, color: '#0F172A' }}>
            Welcome to PromptMedia
          </Typography>
          <Typography variant="body1" sx={{ color: '#475569', mb: 3, lineHeight: 1.7 }}>
            The voice-first AI art social network. Speak your imagination into the orb, let our AI agents refine it, and drop stunning generated art into the feed.
          </Typography>

          <Box sx={{ 
            p: 2, borderRadius: '16px', background: '#FFFBEB', 
            border: '1px solid #FEF3C7', mb: 4, display: 'flex', gap: 2, alignItems: 'flex-start',
            textAlign: 'left'
          }}>
            <WarningAmberRoundedIcon sx={{ color: '#F59E0B', mt: 0.5 }} />
            <Box>
              <Typography variant="subtitle2" sx={{ color: '#92400E', fontWeight: 700 }}>
                Advisory Notice
              </Typography>
              <Typography variant="caption" sx={{ color: '#B45309' }}>
                The Gemini API is currently hitting rate limits. You may experience degraded service or generation errors on the free tier.
              </Typography>
            </Box>
          </Box>

          <Button 
            variant="contained" 
            fullWidth
            onClick={handleCloseFlyer}
            startIcon={<AutoAwesomeRoundedIcon />}
            sx={{ 
              py: 1.5, borderRadius: '12px', fontSize: '1rem',
              background: 'linear-gradient(135deg, #F59E0B, #F43F5E)',
              textTransform: 'none', boxShadow: '0 4px 12px rgba(245, 158, 11, 0.2)'
            }}
          >
            Start Exploring
          </Button>
        </DialogContent>
      </Dialog>
    </Box>
  );
}
