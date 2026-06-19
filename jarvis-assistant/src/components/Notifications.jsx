export default function Notifications() {
  const notifications = [
    { id: 1, type: 'mail', icon: '📧', title: 'New Mail (4)' },
    { id: 2, type: 'alert', icon: '⚠️', title: 'Alert: Weather' }
  ];

  return (
    <div className="card-bg p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-cyan">Notifications</h3>
        <button className="text-gray-400 hover:text-cyan transition">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
          </svg>
        </button>
      </div>
      
      <div className="space-y-2">
        {notifications.map((notif) => (
          <div key={notif.id} className="flex items-center space-x-2 p-2 bg-dark-bg rounded hover:bg-opacity-80 transition cursor-pointer">
            <span className="text-lg">{notif.icon}</span>
            <span className="text-sm text-gray-300">{notif.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
