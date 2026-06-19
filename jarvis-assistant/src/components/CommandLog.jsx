export default function CommandLog({ commands = [] }) {
  return (
    <div className="card-bg p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-cyan">Command Log</h3>
        <button className="text-gray-400 hover:text-cyan transition">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
          </svg>
        </button>
      </div>
      
      <div className="space-y-2 max-h-40 overflow-y-auto">
        {commands.map((cmd, index) => (
          <div key={index} className="text-sm text-gray-400 flex items-start space-x-2 border-l border-cyan pl-3">
            <span className="text-cyan font-semibold mt-0.5">{'>'}</span>
            <span>{cmd}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
