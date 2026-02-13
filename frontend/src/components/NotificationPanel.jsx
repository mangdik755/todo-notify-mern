export default function NotificationPanel({ notifications }) {
  return (
    <div className="w-full bg-white border border-gray-200 rounded-2xl shadow-md p-5">
      <h2 className="text-lg font-bold text-gray-900 mb-4">
        🔔 Notifications
      </h2>

      {notifications.length === 0 ? (
        <p className="text-gray-500 text-sm">No notifications yet...</p>
      ) : (
        <div className="space-y-3 max-h-72 overflow-y-auto pr-2">
          {notifications.map((notif) => (
            <div
              key={notif._id}
              className="p-3 rounded-xl border border-gray-200 hover:bg-gray-50 transition"
            >
              <p className="text-sm font-semibold text-gray-800">
                {notif.message}
              </p>

              <p className="text-xs text-gray-400 mt-1">
                {new Date(notif.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
