// Voice Engine — Web Speech API based STT + TTS pipeline

class VoiceEngine {
  constructor() {
    this.recognition = null;
    this.synthesis = window.speechSynthesis;
    this.state = 'idle'; // idle | listening | processing | speaking
    this.onStateChange = null;
    this.onTranscript = null;
    this.onPartialTranscript = null;
    this.isSupported = 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;

    if (this.isSupported) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = false;
      this.recognition.interimResults = true;
      this.recognition.lang = 'en-US';
      this.recognition.maxAlternatives = 1;

      this.recognition.onresult = (event) => {
        let finalTranscript = '';
        let interimTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }

        if (interimTranscript && this.onPartialTranscript) {
          this.onPartialTranscript(interimTranscript);
        }

        if (finalTranscript && this.onTranscript) {
          this.onTranscript(finalTranscript.trim());
        }
      };

      this.recognition.onerror = (event) => {
        console.warn('Speech recognition error:', event.error);
        if (event.error !== 'aborted') {
          this.setState('idle');
        }
      };

      this.recognition.onend = () => {
        if (this.state === 'listening') {
          this.setState('idle');
        }
      };
    }
  }

  setState(newState) {
    this.state = newState;
    if (this.onStateChange) {
      this.onStateChange(newState);
    }
  }

  startListening() {
    if (!this.isSupported || !this.recognition) return;

    // Stop any ongoing speech
    this.synthesis.cancel();

    try {
      this.recognition.start();
      this.setState('listening');
    } catch (e) {
      console.warn('Could not start recognition:', e);
    }
  }

  stopListening() {
    if (!this.recognition) return;
    try {
      this.recognition.stop();
    } catch (e) {
      // ignore
    }
  }

  async speak(text) {
    if (!text) return;

    this.setState('speaking');

    return new Promise((resolve) => {
      this.synthesis.cancel();

      const chunks = this.splitIntoChunks(text);
      let currentChunk = 0;

      const speakChunk = () => {
        if (currentChunk >= chunks.length) {
          this.setState('idle');
          resolve();
          return;
        }

        const utterance = new SpeechSynthesisUtterance(chunks[currentChunk]);
        utterance.rate = 1.0;
        utterance.pitch = 1.0;
        utterance.volume = 1.0;

        const voices = this.synthesis.getVoices();
        const preferred = voices.find(v =>
          v.name.includes('Google') && v.lang.startsWith('en')
        ) || voices.find(v =>
          v.lang.startsWith('en') && v.name.includes('Natural')
        ) || voices.find(v =>
          v.lang.startsWith('en-US')
        );

        if (preferred) {
          utterance.voice = preferred;
        }

        utterance.onend = () => {
          currentChunk++;
          speakChunk();
        };

        utterance.onerror = () => {
          currentChunk++;
          speakChunk();
        };

        this.synthesis.speak(utterance);
      };

      speakChunk();
    });
  }

  splitIntoChunks(text) {
    const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
    const chunks = [];
    let current = '';

    for (const sentence of sentences) {
      if ((current + sentence).length > 150) {
        if (current) chunks.push(current.trim());
        current = sentence;
      } else {
        current += sentence;
      }
    }
    if (current) chunks.push(current.trim());

    return chunks;
  }

  stop() {
    this.stopListening();
    this.synthesis.cancel();
    this.setState('idle');
  }

  getAvailableVoices() {
    return this.synthesis.getVoices().filter(v => v.lang.startsWith('en'));
  }
}

// Singleton
const voiceEngine = new VoiceEngine();
export default voiceEngine;
