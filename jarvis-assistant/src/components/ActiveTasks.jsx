export default function ActiveTasks() {
  const tasks = [
    'Schedule Meeting',
    'Climate Control'
  ];

  return (
    <div className="card-bg p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-cyan">Active Tasks</h3>
        <button className="text-gray-400 hover:text-cyan transition">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
          </svg>
        </button>
      </div>
      
      <ol className="space-y-2">
        {tasks.map((task, index) => (
          <li key={index} className="text-sm text-gray-300 flex items-center space-x-2">
            <span className="text-cyan font-semibold">{index + 1}.</span>
            <span>{task}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
