import React, { useState } from 'react';
import './Login.css';

function Login({ onClose, onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle login logic here
    console.log('Login attempt:', { username, password });
    onLogin(username);
  };

  const handleGoogleLogin = () => {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    const redirectUri = import.meta.env.VITE_GOOGLE_REDIRECT_URI;
    const authUrl = import.meta.env.VITE_GOOGLE_AUTH_URL;

    if (!clientId) {
      console.error('Google client ID not configured');
      alert('Google OAuth is not configured');
      return;
    }

    // Generate a random state for security
    const state = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    
    // Store state in sessionStorage for verification
    sessionStorage.setItem('google_oauth_state', state);

    // Construct the OAuth URL with implicit flow to get ID token directly
    const scope = 'email profile';
    const responseType = 'token id_token'; // Use implicit flow to get tokens directly
    const url = `${authUrl}?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=${encodeURIComponent(scope)}&response_type=${responseType}&state=${state}&nonce=${state}`;

    // Direct redirect instead of popup
    window.location.href = url;
  };

  return (
    <div className="login-overlay" onClick={onClose}>
      <div className="login-modal" onClick={(e) => e.stopPropagation()}>
        <div className="login-header">
          <h2 className="login-title">JARVIS ACCESS</h2>
          <button className="close-button" onClick={onClose}>×</button>
        </div>
        
        <div className="login-content">
          <div className="jarvis-icon">
            <div className="jarvis-circle">
              <div className="jarvis-inner-circle"></div>
            </div>
          </div>
          
          <form className="login-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Username</label>
              <input
                type="text"
                className="form-input"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                required
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                required
              />
            </div>
            
            <button type="submit" className="login-button">
              <span className="button-text">LOGIN</span>
              <div className="button-glow"></div>
            </button>
          </form>
          
          <div className="social-login">
            <div className="social-divider">
              <span className="divider-line"></span>
              <span className="divider-text">OR</span>
              <span className="divider-line"></span>
            </div>
            
            <div className="social-buttons">
              <button 
                className="social-button google-button"
                onClick={handleGoogleLogin}
              >
                <svg className="social-icon" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span className="social-text">Google</span>
              </button>
            </div>
          </div>
          
          <div className="login-footer">
            <p className="footer-text">Secure Access Required</p>
            <div className="security-indicators">
              <div className="indicator">
                <div className="indicator-dot active"></div>
                <span className="indicator-label">Encrypted</span>
              </div>
              <div className="indicator">
                <div className="indicator-dot active"></div>
                <span className="indicator-label">Secure</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
