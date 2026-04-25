import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Box, Typography, IconButton, Button } from '@mui/material';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import VoiceOrb from '../components/VoiceOrb';
import ConversationBubble from '../components/ConversationBubble';
import voiceEngine from '../services/voiceEngine';
import agentSystem from '../services/agentSystem';
import { addDrop } from '../services/dropStore';
import { Chip } from '@mui/material';

const STYLE_CHIPS = ['Cinematic', 'Watercolor', 'Cyberpunk', '3D Render', 'Anime', 'Minimalist', 'Surreal'];

export default function CreatePage({ onNavigateToFeed }) {
  const [voiceState, setVoiceState] = useState('idle');
  const [conversations, setConversations] = useState([]);
  const [partialTranscript, setPartialTranscript] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeAgent, setActiveAgent] = useState('promptmedia');
  const [generatedImage, setGeneratedImage] = useState(null);
  const [lastRefinedPrompt, setLastRefinedPrompt] = useState('');
  const scrollRef = useRef(null);

  useEffect(() => {
    setConversations(agentSystem.getConversations());
    agentSystem.checkHealth();
    voiceEngine.onStateChange = (state) => setVoiceState(state);
    voiceEngine.onPartialTranscript = (text) => setPartialTranscript(text);
    voiceEngine.onTranscript = (text) => { setPartialTranscript(''); handleUserMessage(text); };
    return () => voiceEngine.stop();
  }, []);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [conversations, partialTranscript]);

  const handleUserMessage = useCallback(async (text) => {
    if (!text.trim() || isProcessing) return;
    setIsProcessing(true);
    setVoiceState('processing');
    setConversations(agentSystem.getConversations());

    const lower = text.toLowerCase();
    const isGenerateCommand = lower.match(/\b(generate|create|make|drop it|do it|go|build it|paint|draw)\b/);

    if (isGenerateCommand && lastRefinedPrompt) {
      // Trigger image generation
      setVoiceState('generating');
      try {
        const result = await agentSystem.generateImage(lastRefinedPrompt);
        setGeneratedImage(result);

        // Auto-drop to feed
        addDrop({
          prompt: result.prompt || lastRefinedPrompt,
          caption: result.caption || '',
          tags: ['aiart', 'promptmedia', 'generativeart', 'voicecreated'],
          style: 'AI Generated',
          category: 'abstract',
          image: result.image,
          mimeType: result.mimeType,
        });

        // Add system message about the generation
        const genMsg = {
          id: Date.now(), role: 'assistant',
          text: '✨ Your art has been created and dropped to the feed! Tap the Feed tab to see it. Want to create another one?',
          agent: 'promptmedia', timestamp: new Date().toISOString(),
        };
        agentSystem.context?.conversations?.push(genMsg);
        setConversations([...agentSystem.getConversations()]);
        await voiceEngine.speak('Your art has been created and dropped to the feed! Want to create another one?');
      } catch (e) {
        const errMsg = {
          id: Date.now(), role: 'assistant',
          text: "I couldn't generate the image right now, but your prompt is saved. Try again or refine it further!",
          agent: 'promptmedia', timestamp: new Date().toISOString(),
        };
        agentSystem.context?.conversations?.push(errMsg);
        setConversations([...agentSystem.getConversations()]);
        await voiceEngine.speak("I couldn't generate the image right now. Try again or refine it further!");
      }
    } else {
      // Normal ADK conversation for prompt refinement
      try {
        const response = await agentSystem.sendMessage(text);
        setActiveAgent(response.agent);
        setConversations([...agentSystem.getConversations()]);
        // Extract refined prompt from response
        if (response.text) setLastRefinedPrompt(text);

        // Check if agent says to generate
        if (response.text && response.text.includes('✨ Generating')) {
          setVoiceState('generating');
          try {
            const result = await agentSystem.generateImage(lastRefinedPrompt || text);
            setGeneratedImage(result);
            addDrop({
              prompt: result.prompt || lastRefinedPrompt || text,
              caption: result.caption || '', tags: ['aiart', 'promptmedia', 'generativeart'],
              style: 'AI Generated', category: 'abstract',
              image: result.image, mimeType: result.mimeType,
            });
            await voiceEngine.speak('Your art has been created and dropped to the feed!');
          } catch (e) {
            await voiceEngine.speak("Image generation is having issues. Try refining your prompt!");
          }
        } else {
          await voiceEngine.speak(response.text);
        }
      } catch (e) {
        console.error('Error:', e);
      }
    }

    setIsProcessing(false);
    setVoiceState('idle');
  }, [isProcessing, lastRefinedPrompt]);

  const handleOrbClick = () => {
    if (voiceState === 'idle') voiceEngine.startListening();
    else if (voiceState === 'listening') voiceEngine.stopListening();
    else if (voiceState === 'speaking') voiceEngine.stop();
  };

  const handleClearChat = () => {
    agentSystem.clearConversations();
    setConversations([]);
    setActiveAgent('promptmedia');
    setGeneratedImage(null);
    setLastRefinedPrompt('');
  };

  const agentColor = getAgentColor(activeAgent);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', position: 'relative' }}>
      {/* Header */}
      {conversations.length > 0 && (
        <Box sx={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          px: 3, py: 1.5, borderBottom: '1px solid rgba(148, 163, 184, 0.06)',
        }}>
          <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 500, letterSpacing: 1 }}>
            {getAgentLabel(activeAgent)}
          </Typography>
          <IconButton onClick={handleClearChat} size="small" sx={{ color: '#475569' }}>
            <DeleteOutlineRoundedIcon fontSize="small" />
          </IconButton>
        </Box>
      )}

      {/* Empty state */}
      {conversations.length === 0 && (
        <Box sx={{
          flex: 1, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: 4, p: 4,
        }}>
          <VoiceOrb state={voiceState} agentColor={agentColor} onClick={handleOrbClick} />
          <Box sx={{ textAlign: 'center', maxWidth: 400, animation: 'fadeInUp 0.8s ease-out' }}>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
              Speak your art ✨
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
              Tap the orb and describe any scene, feeling, or concept. I'll refine your prompt and create stunning AI art.
            </Typography>
          </Box>
        </Box>
      )}

      {/* Conversation + orb */}
      {conversations.length > 0 && (
        <>
          <Box ref={scrollRef} sx={{
            flex: 1, overflow: 'auto', display: 'flex', flexDirection: 'column',
            gap: 0.5, px: { xs: 2, md: 4 }, py: 2, pb: '260px',
          }}>
            {conversations.map((conv, i) => (
              <ConversationBubble
                key={conv.id || i} role={conv.role} text={conv.text}
                agent={getAgentLabel(conv.agent)} agentEmoji={getAgentEmoji(conv.agent)}
                agentColor={getAgentColor(conv.agent)} timestamp={conv.timestamp}
              />
            ))}

            {/* Generated image preview */}
            {generatedImage && generatedImage.image && (
              <Box sx={{
                alignSelf: 'flex-start', maxWidth: '80%',
                animation: 'fadeInScale 0.5s ease-out',
              }}>
                <Box sx={{
                  borderRadius: '16px', overflow: 'hidden',
                  border: '1px solid rgba(245, 158, 11, 0.3)',
                  boxShadow: '0 0 30px rgba(245, 158, 11, 0.1)',
                }}>
                  <img
                    src={`data:${generatedImage.mimeType};base64,${generatedImage.image}`}
                    alt="Generated art" style={{ width: '100%', display: 'block' }}
                  />
                </Box>
                {generatedImage.caption && (
                  <Typography variant="caption" sx={{ color: '#94A3B8', mt: 0.5, display: 'block', fontStyle: 'italic' }}>
                    {generatedImage.caption}
                  </Typography>
                )}
              </Box>
            )}

            {partialTranscript && (
              <Box sx={{
                p: 1.5, borderRadius: '12px',
                background: 'rgba(245, 158, 11, 0.05)',
                border: '1px dashed rgba(245, 158, 11, 0.2)',
                color: '#475569', fontStyle: 'italic', fontSize: '0.875rem',
                maxWidth: '85%', alignSelf: 'flex-end',
              }}>
                🎙️ {partialTranscript}...
              </Box>
            )}
          </Box>

          {/* Quick Style Chips */}
          <Box sx={{
            px: { xs: 2, md: 4 }, pb: 2, display: 'flex', gap: 1, overflowX: 'auto',
            '&::-webkit-scrollbar': { display: 'none' }, msOverflowStyle: 'none', scrollbarWidth: 'none',
            justifyContent: 'center', mb: { xs: 6, md: 0 }, mt: -1, zIndex: 11
          }}>
            {STYLE_CHIPS.map(style => (
              <Chip 
                key={style} 
                label={style} 
                onClick={() => handleUserMessage(style)}
                sx={{ 
                  background: 'rgba(245, 158, 11, 0.1)', color: '#D97706',
                  border: '1px solid rgba(245, 158, 11, 0.2)',
                  fontWeight: 600, fontSize: '0.85rem', height: 32, cursor: 'pointer',
                  '&:hover': { background: 'rgba(245, 158, 11, 0.2)' }
                }} 
              />
            ))}
          </Box>

          <Box sx={{
            position: 'absolute', bottom: { xs: 80, md: 24 },
            left: '50%', transform: 'translateX(-50%)', zIndex: 10,
          }}>
            <VoiceOrb state={voiceState} agentColor={agentColor} onClick={handleOrbClick} />
          </Box>
        </>
      )}
    </Box>
  );
}

function getAgentColor(agent) {
  const colors = { promptmedia: '#F59E0B', prompt_refiner: '#F59E0B', caption_writer: '#F43F5E', style_curator: '#6366F1' };
  return colors[agent] || '#F59E0B';
}
function getAgentEmoji(agent) {
  const emojis = { promptmedia: '🎨', prompt_refiner: '✏️', caption_writer: '✍️', style_curator: '🎭' };
  return emojis[agent] || '🎨';
}
function getAgentLabel(agent) {
  const labels = { promptmedia: 'PromptMedia', prompt_refiner: 'Prompt Refiner', caption_writer: 'Caption Writer', style_curator: 'Style Curator' };
  return labels[agent] || 'PromptMedia';
}
