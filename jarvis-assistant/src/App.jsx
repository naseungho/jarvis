import React, { useState, useEffect } from 'react';
import './App.css';
import TopBar from './components/TopBar';
import LeftSidebar from './components/LeftSidebar';
import RightSidebar from './components/RightSidebar';
import MainCenter from './components/MainCenter';
import CommandLog from './components/CommandLog';
import Login from './components/Login';

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('jarvis_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error('Error parsing stored user:', e);
        localStorage.removeItem('jarvis_user');
      }
    }

    // Handle OAuth callback from URL fragment (implicit flow)
    const hashParams = new URLSearchParams(window.location.hash.substring(1));
    const accessToken = hashParams.get('access_token');
    const idToken = hashParams.get('id_token');
    const state = hashParams.get('state');

    console.log('OAuth callback parameters:', { accessToken, idToken, state });
    console.log('All hash params:', Object.fromEntries(hashParams));

    if (idToken && state) {
      // Verify state matches
      const storedState = sessionStorage.getItem('google_oauth_state');
      console.log('URL State:', state);
      console.log('Stored State:', storedState);
      if (state === storedState) {
        console.log('Google OAuth ID token received');
        
        // Decode JWT token to get user information
        try {
          // Properly decode UTF-8 characters from base64
          const base64Payload = idToken.split('.')[1];
          const decodedPayload = decodeURIComponent(atob(base64Payload).split('').map(function(c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
          }).join(''));
          const tokenPayload = JSON.parse(decodedPayload);
          console.log('Decoded token payload:', tokenPayload);
          
          // Extract username with fallbacks
          let username = 'Google User';
          if (tokenPayload.name) {
            username = tokenPayload.name;
          } else if (tokenPayload.given_name) {
            username = tokenPayload.given_name;
          } else if (tokenPayload.email) {
            username = tokenPayload.email.split('@')[0];
          }
          
          console.log('Extracted username:', username);
          console.log('Token payload:', tokenPayload);
          
          const userDataWithUsername = { 
            accessToken,
            idToken,
            provider: 'google',
            username: username,
            name: tokenPayload.name,
            given_name: tokenPayload.given_name,
            email: tokenPayload.email,
            picture: tokenPayload.picture
          };
          setUser(userDataWithUsername);
          localStorage.setItem('jarvis_user', JSON.stringify(userDataWithUsername));
          setShowLogin(false);
          // Clear URL fragment
          window.history.replaceState({}, document.title, window.location.pathname);
          sessionStorage.removeItem('google_oauth_state');
        } catch (e) {
          console.error('Error decoding ID token:', e);
        }
      } else {
        console.error('State mismatch - possible CSRF attack');
      }
    }

    // Handle OAuth callback from popup
    const handleOAuthCallback = (event) => {
      // Check if this is a callback from our popup
      if (event.data.type === 'google_oauth_callback') {
        const { code: popupCode, state: returnedState } = event.data;
        
        // Verify state matches
        const storedState = sessionStorage.getItem('google_oauth_state');
        if (returnedState !== storedState) {
          console.error('State mismatch - possible CSRF attack');
          return;
        }

        // Clear the stored state
        sessionStorage.removeItem('google_oauth_state');

        // Handle successful login
        if (popupCode) {
          console.log('Google OAuth code received from popup:', popupCode);
          const userDataWithUsername = { code: popupCode, provider: 'google', username: 'google_user' };
          setUser(userDataWithUsername);
          localStorage.setItem('jarvis_user', JSON.stringify(userDataWithUsername));
          setShowLogin(false);
        }
      }
    };

    window.addEventListener('message', handleOAuthCallback);

    return () => {
      window.removeEventListener('message', handleOAuthCallback);
    };
  }, []);

  const handleLoginClick = () => {
    console.log('Login clicked');
    setShowLogin(true);
  };

  const handleLoginClose = () => {
    console.log('Login closed');
    setShowLogin(false);
  };

  const handleLogin = (username, userData = {}) => {
    console.log('User logged in:', username, userData);
    const userDataWithUsername = { ...userData, username };
    setUser(userDataWithUsername);
    localStorage.setItem('jarvis_user', JSON.stringify(userDataWithUsername));
    setShowLogin(false);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('jarvis_user');
    setShowLogin(true);
    // Force page reload to clear any cached data
    window.location.reload();
  };

  return (
    <div className="jarvis-container">
      <TopBar onLoginClick={handleLoginClick} user={user} onLogout={handleLogout} />
      <div className="main-content">
        <LeftSidebar user={user} />
        <MainCenter user={user} />
        <RightSidebar />
      </div>
      <CommandLog />
      {showLogin && (
        <Login 
          onClose={handleLoginClose} 
          onLogin={handleLogin}
        />
      )}
    </div>
  );
}

export default App;
