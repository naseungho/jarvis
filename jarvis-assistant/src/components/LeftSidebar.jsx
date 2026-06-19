import React from 'react';
import './LeftSidebar.css';

function LeftSidebar({ user }) {
  const getUsername = () => {
    console.log('LeftSidebar user:', user);
    if (user && user.username) {
      console.log('Username from user:', user.username);
      return user.username;
    }
    return 'User';
  };

  return (
    <div className="left-sidebar">
      <div className="sidebar-section">
        <h3 className="section-title">System Overview</h3>
        <div className="system-metrics">
          <div className="metric">
            <span className="metric-label">CPU</span>
            <div className="metric-bar">
              <div className="metric-fill" style={{ width: '24%' }}></div>
            </div>
            <span className="metric-value">24%</span>
          </div>
          <div className="metric">
            <span className="metric-label">Memory</span>
            <div className="metric-bar">
              <div className="metric-fill" style={{ width: '18%' }}></div>
            </div>
            <span className="metric-value">18%</span>
          </div>
          <div className="metric">
            <span className="metric-label">Network</span>
            <span className="metric-status stable">Stable</span>
          </div>
        </div>
      </div>

      <div className="sidebar-section">
        <h3 className="section-title">Core Status</h3>
        <div className="core-status">
          <div className="status-item">
            <span className="status-label">CPU</span>
            <span className="status-value online">ONLINE</span>
          </div>
          <div className="status-item">
            <span className="status-label">Vitals</span>
            <span className="status-value normal">Normal</span>
          </div>
        </div>
      </div>

      <div className="sidebar-section welcome-section">
        <div className="welcome-message">
          <p className="greeting">Good Evening, {getUsername()}.</p>
          <p className="system-status">System initialized.</p>
        </div>
      </div>
    </div>
  );
}

export default LeftSidebar;
