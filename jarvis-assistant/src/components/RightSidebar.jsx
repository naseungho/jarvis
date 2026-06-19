import React from 'react';
import './RightSidebar.css';

function RightSidebar() {
  return (
    <div className="right-sidebar">
      <div className="sidebar-section">
        <h3 className="section-title">Active Tasks</h3>
        <div className="tasks-list">
          <div className="task-item">
            <span className="task-number">1</span>
            <span className="task-text">Schedule Meeting</span>
          </div>
          <div className="task-item">
            <span className="task-number">2</span>
            <span className="task-text">Climate Control</span>
          </div>
        </div>
      </div>

      <div className="sidebar-section">
        <h3 className="section-title">Notifications</h3>
        <div className="notifications-list">
          <div className="notification-item">
            <span className="notification-icon">✉</span>
            <span className="notification-text">New Mail</span>
            <span className="notification-count">(4)</span>
          </div>
          <div className="notification-item">
            <span className="notification-icon">⚠</span>
            <span className="notification-text">Alert: Weather</span>
          </div>
        </div>
      </div>

      <div className="sidebar-section">
        <h3 className="section-title">Daily Dashboard</h3>
        <div className="dashboard-content">
          <div className="dashboard-item">
            <span className="dashboard-label">Weather</span>
            <span className="dashboard-value">19°C, Partly Cloudy</span>
          </div>
          <div className="dashboard-item">
            <span className="dashboard-label">Time</span>
            <span className="dashboard-value">21:18 | OCT 26 | SEOUL</span>
          </div>
          <div className="dashboard-item">
            <span className="dashboard-label">Smart Home</span>
            <span className="dashboard-value">Lights ON, Temp 22°C</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RightSidebar;
