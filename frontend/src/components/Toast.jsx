import { useEffect } from "react";

export default function Toast({ message, onClose }) {
  // Cek apakah ini pesan sukses (untuk warna hijau)
  const isSuccess = message.toLowerCase().includes("hore") || message.toLowerCase().includes("berhasil") || message.toLowerCase().includes("siap");

  // Opsional: Auto close setelah 3 detik
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`w-full max-w-sm shadow-xl rounded-2xl p-4 flex items-center gap-3 animate-slideIn border-2 pointer-events-auto transition-all transform hover:scale-105 ${
      isSuccess 
        ? "bg-white border-green-100 shadow-green-100/50" 
        : "bg-white border-blue-100 shadow-blue-100/50"
    }`}>
      
      {/* Icon Bulat */}
      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
        isSuccess ? "bg-green-100 text-green-600" : "bg-blue-100 text-blue-600"
      }`}>
        {isSuccess ? "🎉" : "🔔"}
      </div>

      {/* Text Message */}
      <p className="text-sm font-bold text-slate-700 flex-1 leading-snug">
        {message}
      </p>

      {/* Close Button */}
      <button
        onClick={onClose}
        className="w-6 h-6 rounded-full bg-slate-100 text-slate-400 hover:bg-red-100 hover:text-red-500 flex items-center justify-center transition"
      >
        ×
      </button>
    </div>
  );
}