class TTSService {
  constructor() {
    this.synthesis = window.speechSynthesis;
    this.isSpeaking = false;
    this.onEnd = null;
  }

  speak(text, options = {}) {
    if (!this.synthesis) {
      console.error('Speech synthesis not supported');
      return false;
    }

    // Cancel any ongoing speech
    this.synthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Set options
    utterance.lang = options.lang || 'ko-KR';
    utterance.rate = options.rate || 1;
    utterance.pitch = options.pitch || 1;
    utterance.volume = options.volume || 1;

    // Try to get a Korean voice
    if (options.lang === 'ko-KR') {
      const voices = this.synthesis.getVoices();
      const koreanVoice = voices.find(voice => voice.lang.includes('ko'));
      if (koreanVoice) {
        utterance.voice = koreanVoice;
      }
    }

    utterance.onstart = () => {
      this.isSpeaking = true;
    };

    utterance.onend = () => {
      this.isSpeaking = false;
      if (this.onEnd) {
        this.onEnd();
      }
    };

    utterance.onerror = (event) => {
      console.error('Speech synthesis error:', event.error);
      this.isSpeaking = false;
    };

    this.synthesis.speak(utterance);
    return true;
  }

  stop() {
    if (this.synthesis) {
      this.synthesis.cancel();
      this.isSpeaking = false;
    }
  }

  setEndCallback(callback) {
    this.onEnd = callback;
  }

  getVoices() {
    return this.synthesis.getVoices();
  }
}

export default new TTSService();
