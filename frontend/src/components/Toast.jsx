export default function Toast({ message, onClose }) {
  return (
    <div className="w-full max-w-sm bg-white shadow-lg rounded-xl border border-gray-200 p-4 flex justify-between items-center gap-3 animate-slideIn">
      <p className="text-sm text-gray-800">{message}</p>

      <button
        onClick={onClose}
        className="text-gray-500 hover:text-gray-800 text-lg font-bold"
      >
        ×
      </button>
    </div>
  );
}
