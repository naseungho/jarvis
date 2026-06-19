export default function DailyDashboard() {
  return (
    <div className="card-bg p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-cyan">Daily Dashboard</h3>
        <button className="text-gray-400 hover:text-cyan transition">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
          </svg>
        </button>
      </div>
      
      <div className="space-y-3">
        <div className="bg-dark-bg rounded p-3 border border-dark-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-cyan font-semibold">☀️ Weather</span>
          </div>
          <p className="text-sm text-gray-300">19°C, Partly Cloudy</p>
        </div>
        
        <div className="bg-dark-bg rounded p-3 border border-dark-border">
          <div className="text-sm text-gray-400 mb-1">📅 Today</div>
          <p className="text-sm text-gray-300">21:18 | OCT 26 | SEOUL</p>
        </div>
        
        <div className="bg-dark-bg rounded p-3 border border-dark-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-cyan font-semibold">🏠 Smart Home</span>
          </div>
          <p className="text-sm text-gray-300">Lights 50%, Temp 22°C</p>
        </div>
      </div>
    </div>
  );
}
