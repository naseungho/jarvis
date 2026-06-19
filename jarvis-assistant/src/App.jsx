import React, { useState, useEffect } from 'react';
import SystemOverview from './components/SystemOverview';
import CoreStatus from './components/CoreStatus';
import ActiveTasks from './components/ActiveTasks';
import Notifications from './components/Notifications';
import DailyDashboard from './components/DailyDashboard';
import CommandLog from './components/CommandLog';
import JarvisCenter from './components/JarvisCenter';

export default function App() {
  const [isListening, setIsListening] = useState(true);
  const [commandHistory, setCommandHistory] = useState([
    "Searching 'SpaceX launch schedule'",
    "Jarvis: 19:30, Tuesday"
  ]);

  return (
    <div className="min-h-screen bg-dark-bg text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold jarvis-glow">JARVIS</h1>
          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-dark-card rounded-lg transition">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4" />
              </svg>
            </button>
            <button className="p-2 hover:bg-dark-card rounded-lg transition">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-3 space-y-6">
            <SystemOverview />
            <CoreStatus />
          </div>

          {/* Center Column */}
          <div className="lg:col-span-6 space-y-6">
            <JarvisCenter isListening={isListening} />
            <CommandLog commands={commandHistory} />
            <p className="text-sm text-gray-500 text-center">
              Good Evening, Tony. System initialized.
            </p>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-3 space-y-6">
            <ActiveTasks />
            <Notifications />
            <DailyDashboard />
          </div>
        </div>
      </div>
    </div>
  );
}
