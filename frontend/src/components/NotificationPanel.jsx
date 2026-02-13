import { useState } from "react";
import { ChevronDown, ChevronUp, Bell } from "lucide-react"; // Pastikan install lucide-react atau ganti dengan emoji jika tidak ada

export default function NotificationPanel({ notifications }) {
  // State untuk mengatur buka/tutup panel
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full bg-white/90 backdrop-blur-sm border-2 border-white rounded-[1.5rem] shadow-xl shadow-purple-100 overflow-hidden transition-all duration-300">
      
      {/* HEADER: Klik disini untuk toggle */}
      <div 
        onClick={() => setIsOpen(!isOpen)} 
        className={`p-5 flex items-center justify-between cursor-pointer transition-colors duration-200 ${
          isOpen ? "bg-purple-50/50" : "hover:bg-slate-50"
        }`}
      >
        <div className="flex items-center gap-3">
          {/* Ikon Lonceng dengan background bulat */}
          <div className={`p-2 rounded-xl transition-colors ${
             isOpen ? "bg-purple-500 text-white shadow-lg shadow-purple-200" : "bg-purple-100 text-purple-600"
          }`}>
            <Bell size={20} />
          </div>
          
          <div>
             <h2 className="text-lg font-extrabold text-slate-800 leading-tight">
                Notifikasi
             </h2>
             {/* Tampilkan jumlah notifikasi jika panel tertutup */}
             {!isOpen && notifications.length > 0 && (
                <p className="text-xs text-slate-500 font-medium">
                  Ada <span className="text-purple-600 font-bold">{notifications.length} pesan</span> belum dibaca
                </p>
             )}
          </div>
        </div>

        {/* Ikon Panah (Chevron) */}
        <div className="text-slate-400 bg-white p-2 rounded-full border border-slate-100 shadow-sm">
          {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </div>
      </div>

      {/* ISI KONTEN: Hanya muncul jika isOpen === true */}
      {isOpen && (
        <div className="px-5 pb-5 animate-in slide-in-from-top-2 duration-300 fade-in">
          {/* Garis pemisah tipis */}
          <div className="h-px w-full bg-slate-100 mb-4 mx-auto"></div>

          {notifications.length === 0 ? (
            <div className="text-center py-8 opacity-60">
                <p className="text-4xl mb-2">📭</p>
                <p className="text-slate-500 text-sm font-semibold">Sepi nih, belum ada kabar baru.</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-72 overflow-y-auto pr-2 custom-scrollbar">
              {notifications.map((notif) => (
                <div
                  key={notif._id}
                  className="group relative p-4 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md hover:border-purple-300 transition-all duration-200"
                >
                  <div className="flex gap-3">
                    {/* Dot indikator pesan */}
                    <div className="mt-1.5 w-2 h-2 rounded-full bg-purple-400 shrink-0"></div>
                    
                    <div>
                        <p className="text-sm font-bold text-slate-700 group-hover:text-purple-700 transition-colors leading-relaxed">
                            {notif.message}
                        </p>

                        <p className="text-[10px] font-bold text-slate-400 mt-2 bg-slate-50 w-fit px-2 py-1 rounded-md">
                            🕒 {new Date(notif.createdAt).toLocaleString()}
                        </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}