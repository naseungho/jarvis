import React, { useState, useEffect, useRef } from 'react';
import './MainCenter.css';
import sttService from '../services/sttService';
import ttsService from '../services/ttsService';
import llmService from '../services/llmService';

function MainCenter({ user }) {
  const [isActive, setIsActive] = useState(true);
  const [audioBars, setAudioBars] = useState([]);
  const [isListening, setIsListening] = useState(false);
  const [isWakeWordListening, setIsWakeWordListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [status, setStatus] = useState('STANDBY');
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const microphoneRef = useRef(null);

  useEffect(() => {
    // Start wake word detection on mount
    startWakeWordDetection();

    // Generate random audio bars for visualization
    const bars = Array.from({ length: 20 }, () => Math.random() * 100);
    setAudioBars(bars);

    const interval = setInterval(() => {
      if (isListening || isWakeWordListening) {
        setAudioBars(Array.from({ length: 20 }, () => Math.random() * 100));
      } else {
        setAudioBars(Array.from({ length: 20 }, () => 5));
      }
    }, 100);

    return () => {
      clearInterval(interval);
      sttService.stop();
    };
  }, []);

  const startWakeWordDetection = async () => {
    try {
      setIsWakeWordListening(true);
      setStatus('STANDBY');
      
      sttService.setResultCallback((text, isFinal) => {
        if (isFinal) {
          // Check for wake word "자비스"
          const normalizedText = text.toLowerCase().replace(/\s/g, '');
          if (normalizedText.includes('자비스') || normalizedText.includes('jarvis')) {
            // Wake word detected, speak greeting and switch to command listening
            setIsWakeWordListening(false);
            handleWakeWordDetected();
          }
        }
      });

      sttService.setErrorCallback((error) => {
        console.error('STT error:', error);
        setStatus('ERROR');
        setIsWakeWordListening(false);
      });

      sttService.setEndCallback(() => {
        // Restart wake word detection
        if (!isListening && !isWakeWordListening) {
          setTimeout(() => startWakeWordDetection(), 500);
        }
      });

      const started = sttService.start();
      if (!started) {
        setStatus('ERROR');
        setIsWakeWordListening(false);
      }
    } catch (error) {
      console.error('Error starting wake word detection:', error);
      setStatus('ERROR');
      setIsWakeWordListening(false);
    }
  };

  const handleWakeWordDetected = () => {
    // Get user's name for greeting
    console.log('User object:', user);
    const userName = user?.username || user?.name || user?.email?.split('@')[0] || '사용자';
    console.log('Username for greeting:', userName);
    const greeting = `안녕하세요, ${userName}님. 무엇을 도와드릴까요`;
    
    setStatus('SPEAKING');
    setResponse(greeting);
    setIsSpeaking(true);
    
    // Speak the greeting
    ttsService.speak(greeting, { lang: 'ko-KR' });
    
    ttsService.setEndCallback(() => {
      setIsSpeaking(false);
      setResponse('');
      // Switch to command listening after greeting
      startCommandListening();
    });
  };

  const startCommandListening = async () => {
    try {
      setStatus('LISTENING');
      setIsListening(true);
      setTranscript('');
      setResponse('');
      
      console.log('Starting command listening...');
      
      sttService.setResultCallback((text, isFinal) => {
        console.log('STT result:', text, 'isFinal:', isFinal);
        setTranscript(text);
        if (isFinal) {
          handleUserInput(text);
        }
      });

      sttService.setErrorCallback((error) => {
        console.error('STT error:', error);
        setStatus('ERROR');
        setIsListening(false);
      });

      sttService.setEndCallback(() => {
        console.log('STT ended');
        setIsListening(false);
      });

      const started = sttService.start();
      console.log('STT started:', started);
      if (!started) {
        setStatus('ERROR');
        setIsListening(false);
      }
    } catch (error) {
      console.error('Error starting command listening:', error);
      setStatus('ERROR');
      setIsListening(false);
    }
  };

  const stopListening = () => {
    sttService.stop();
    setIsListening(false);
    setStatus('PROCESSING');
  };

  const handleUserInput = async (userText) => {
    setStatus('PROCESSING');
    setTranscript(userText);
    
    try {
      const systemPrompt = `You are JARVIS, a highly advanced AI assistant with a natural, conversational personality. 
      - Respond like a helpful, intelligent assistant who speaks naturally
      - Avoid robotic phrases like "I understand" or "I can help you with that"
      - Use natural Korean conversational style
      - Keep responses concise but friendly
      - Sound like a real person, not an AI
      - If the user speaks in Korean, respond in Korean
      - Be direct and practical in your responses`;
      
      const aiResponse = await llmService.sendMessage(userText, systemPrompt);
      setResponse(aiResponse);
      setStatus('SPEAKING');
      
      // Speak the response
      ttsService.speak(aiResponse, { lang: 'ko-KR' });
      setIsSpeaking(true);
      
      ttsService.setEndCallback(() => {
        console.log('TTS ended, restarting command listening');
        setIsSpeaking(false);
        setStatus('LISTENING');
        // Continue listening for commands instead of going back to wake word detection
        setTimeout(() => {
          console.log('Timeout reached, starting command listening');
          startCommandListening();
        }, 500);
      });
    } catch (error) {
      console.error('Error processing user input:', error);
      setStatus('ERROR');
      setResponse('죄송합니다. 오류가 발생했습니다.');
      setTimeout(() => startCommandListening(), 2000);
    }
  };

  const toggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startCommandListening();
    }
  };

  return (
    <div className="main-center">
      <div className="status-header">
        <div className={`status-indicator ${isActive ? 'active' : ''}`}></div>
        <span className="status-text">J.A.R.V.I.S. ACTIVE</span>
      </div>

      <div className="audio-visualization">
        <div className="jarvis-center-logo">
          <div className="circle-ring"></div>
          <div className="circle-inner"></div>
          <div className="jarvis-text">J.A.R.V.I.S.</div>
        </div>
        <div className="waveform">
          {audioBars.map((height, index) => (
            <div
              key={index}
              className="wave-bar"
              style={{
                height: `${height}%`,
                animationDelay: `${index * 0.05}s`
              }}
            ></div>
          ))}
        </div>
      </div>

      <div className="voice-controls">
        <button 
          className={`voice-button ${isListening ? 'listening' : ''} ${isWakeWordListening ? 'standby' : ''}`}
          onClick={toggleListening}
          disabled={status === 'PROCESSING' || status === 'SPEAKING'}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
            <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
            <line x1="12" y1="19" x2="12" y2="23"></line>
            <line x1="8" y1="23" x2="16" y2="23"></line>
          </svg>
          {status === 'STANDBY' ? 'Say "자비스" to activate' : isListening ? 'Listening...' : 'Tap to Speak'}
        </button>
      </div>

      {transcript && (
        <div className="transcript-section">
          <div className="transcript-label">You:</div>
          <div className="transcript-text">{transcript}</div>
        </div>
      )}

      {response && (
        <div className="response-section">
          <div className="response-label">JARVIS:</div>
          <div className="response-text">{response}</div>
        </div>
      )}

      <div className="status-badge">
        <span className="status-badge-text">STATUS: {status}</span>
      </div>
    </div>
  );
}

export default MainCenter;
