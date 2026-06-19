import React from 'react';
import './CommandLog.css';

function CommandLog() {
  return (
    <div className="command-log">
      <div className="log-header">
        <h3 className="log-title">Command Log</h3>
      </div>
      <div className="log-content">
        <div className="log-entry">
          <span className="log-prompt">&gt;</span>
          <span className="log-command">Searching "SpaceX launch schedule"</span>
        </div>
        <div className="log-entry response">
          <span className="log-prompt">&gt;</span>
          <span className="log-command jarvis-response">Jarvis: 19:30, Tuesday</span>
        </div>
      </div>
    </div>
  );
}

export default CommandLog;
