import { X, Bell, CheckCircle, AlertCircle } from "lucide-react"; // Pastikan import icon

export default function ToastNotification({ notif, onClose }) {
  // Cek tipe notifikasi dari pesan (untuk menentukan warna ikon)
  const isSuccess = notif.message.toLowerCase().includes("hore") || notif.message.toLowerCase().includes("berhasil");
  const isError = notif.message.toLowerCase().includes("gagal") || notif.message.toLowerCase().includes("error");

  return (
    <div className="w-80 relative pointer-events-auto flex items-start gap-3 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl shadow-slate-200 border-2 border-white animate-slideIn hover:scale-[1.02] transition-transform duration-200">
      
      {/* Icon Area */}
      <div className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center shadow-sm ${
        isSuccess 
          ? "bg-green-100 text-green-600" 
          : isError 
            ? "bg-red-100 text-red-600"
            : "bg-blue-100 text-blue-600"
      }`}>
        {isSuccess ? <CheckCircle size={20} /> : isError ? <AlertCircle size={20} /> : <Bell size={20} />}
      </div>

      {/* Content Area */}
      <div className="flex-1 min-w-0">
        <h4 className={`text-sm font-extrabold ${
           isSuccess ? "text-green-700" : isError ? "text-red-700" : "text-slate-800"
        }`}>
          {isSuccess ? "Berhasil!" : isError ? "Oops!" : "Info Baru"}
        </h4>
        
        <p className="text-sm text-slate-600 font-medium mt-0.5 leading-snug break-words">
          {notif.message}
        </p>
        
        <p className="text-[10px] text-slate-400 mt-2 font-bold bg-slate-50 w-fit px-2 py-1 rounded-md">
          {new Date(notif.createdAt || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>

      {/* Close Button */}
      <button
        onClick={(e) => {
            e.stopPropagation(); // Mencegah klik tembus ke elemen lain jika ada
            onClose();
        }}
        className="text-slate-300 hover:text-slate-500 hover:bg-slate-100 p-1 rounded-lg transition-colors absolute top-2 right-2"
      >
        <X size={16} />
      </button>
    </div>
  );
}