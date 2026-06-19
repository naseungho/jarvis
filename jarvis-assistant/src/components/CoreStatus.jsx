export default function CoreStatus() {
  return (
    <div className="card-bg p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-cyan">Core Status</h3>
        <button className="text-gray-400 hover:text-cyan transition">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
          </svg>
        </button>
      </div>
      
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-green-400"></div>
            <span className="text-sm text-gray-300">CPU</span>
          </div>
          <span className="text-green-400 font-semibold text-sm">ONLINE</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-green-400"></div>
            <span className="text-sm text-gray-300">Vitals</span>
          </div>
          <span className="text-green-400 font-semibold text-sm">NORMAL</span>
        </div>
      </div>
    </div>
  );
}
