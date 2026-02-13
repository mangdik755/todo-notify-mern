import { X } from "lucide-react";

export default function ToastNotification({ notif, onClose }) {
  return (
    <div className="w-80 bg-white border border-gray-200 shadow-xl rounded-2xl p-4 flex gap-3 animate-slideIn">
      {/* Icon */}
      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600">
        🔔
      </div>

      {/* Content */}
      <div className="flex-1">
        <p className="text-sm font-semibold text-gray-900">New Notification</p>
        <p className="text-sm text-gray-600 mt-1">{notif.message}</p>
        <p className="text-xs text-gray-400 mt-2">
          {new Date(notif.createdAt || Date.now()).toLocaleString()}
        </p>
      </div>

      {/* Close */}
      <button
        onClick={onClose}
        className="text-gray-400 hover:text-gray-800 transition"
      >
        <X size={18} />
      </button>
    </div>
  );
}
