import React, { useState, useEffect } from 'react';

export default function JarvisCenter({ isListening = true }) {
  const [animationPhase, setAnimationPhase] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationPhase(prev => (prev + 1) % 20);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const waveHeight = Math.sin(animationPhase * Math.PI / 10) * 10;

  return (
    <div className="card-bg p-8 flex flex-col items-center justify-center min-h-96 relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(0, 217, 255, 0.1)" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Status Badge */}
      <div className="mb-6 flex items-center space-x-2">
        <div className={`w-3 h-3 rounded-full ${isListening ? 'bg-cyan animate-pulse' : 'bg-orange'}`}></div>
        <span className="text-sm text-gray-400">
          J.A.R.V.I.S. ACTIVE<br/>
          <span className="text-cyan text-xs">STATUS—{isListening ? 'LISTENING' : 'THINKING'}</span>
        </span>
      </div>

      {/* Main Circle with Glow */}
      <div className="relative w-64 h-64 flex items-center justify-center mb-8">
        {/* Outer Glow */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan/20 via-cyan/10 to-cyan/20 blur-2xl animate-pulse"></div>

        {/* Animated Rings */}
        <svg className="absolute w-full h-full" viewBox="0 0 256 256">
          <circle cx="128" cy="128" r="120" fill="none" stroke="rgba(0, 217, 255, 0.1)" strokeWidth="1" />
          <circle cx="128" cy="128" r="100" fill="none" stroke="rgba(0, 217, 255, 0.15)" strokeWidth="1" 
            style={{ animation: 'rotate 8s linear infinite' }} />
          <circle cx="128" cy="128" r="80" fill="none" stroke="rgba(0, 217, 255, 0.2)" strokeWidth="1"
            style={{ animation: 'rotate-reverse 6s linear infinite' }} />
        </svg>

        {/* Center Glowing Circle */}
        <div className="relative w-32 h-32 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-gradient-to-b from-cyan to-cyan-dark blur-lg opacity-60"></div>
          <div className="absolute inset-2 rounded-full bg-dark-bg border-2 border-cyan shadow-lg" style={{ boxShadow: '0 0 30px rgba(0, 217, 255, 0.5)' }}></div>
          
          {/* Inner Content */}
          <div className="relative z-10 text-center">
            <div className="text-3xl font-bold jarvis-glow mb-2">⚡</div>
            <div className="text-sm font-semibold text-cyan">J.A.R.V.I.S</div>
            <div className="text-xs text-gray-400 mt-1">AI ASSISTANT</div>
          </div>

          {/* Audio Waves */}
          {isListening && (
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 256 256">
              {[1, 2, 3, 4].map((i) => (
                <g key={i} opacity={1 - (animationPhase % 20) / 40}>
                  <circle cx="128" cy="128" r={30 + i * 15} fill="none" stroke="rgba(0, 217, 255, 0.3)" strokeWidth="2" />
                </g>
              ))}
            </svg>
          )}
        </div>
      </div>

      {/* Waveform */}
      <div className="w-full max-w-md h-16 flex items-end justify-center space-x-1 px-4">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="bg-gradient-to-t from-cyan to-cyan/50 rounded-sm"
            style={{
              width: '3px',
              height: `${20 + Math.sin((i + animationPhase) * Math.PI / 10) * 15}px`,
              opacity: 0.6 + Math.random() * 0.4,
              transition: 'height 0.05s ease-in'
            }}
          ></div>
        ))}
      </div>

      {/* Command Input */}
      <div className="mt-8 w-full max-w-md">
        <input
          type="text"
          placeholder="COMMAND: 'Define next schedule'"
          className="w-full px-4 py-2 bg-dark-bg border border-cyan rounded text-cyan text-sm focus:outline-none focus:shadow-lg focus:shadow-cyan/50 placeholder-gray-500"
        />
      </div>

      <style>{`
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes rotate-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
      `}</style>
    </div>
  );
}
