import { useState } from "react";
import api from "../api/axios";
import { Plus, Calendar, Type } from "lucide-react"; // Pastikan install lucide-react

export default function TodoForm({ refreshTodos }) {
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    setLoading(true);
    try {
      await api.post("/todos", { title, dueDate });
      setTitle("");
      setDueDate("");
      refreshTodos(); // Refresh list setelah sukses
    } catch (error) {
      console.error("Gagal tambah tugas", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-[2rem] shadow-xl shadow-blue-100/50 p-6 border-4 border-white relative overflow-hidden group hover:border-blue-50 transition-colors">
      {/* Dekorasi Garis Atas */}
      <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400"></div>

      <h3 className="text-xl font-extrabold text-slate-800 mb-5 flex items-center gap-2">
        <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
          <Plus size={20} strokeWidth={3} />
        </div>
        Tambah Tugas
      </h3>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Input Judul */}
        <div>
           <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1 mb-1 block">Judul Tugas</label>
           <div className="relative">
              <Type className="absolute left-4 top-3.5 text-slate-300" size={18} />
              <input
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl pl-12 pr-4 py-3 focus:outline-none focus:border-blue-400 focus:bg-white transition font-medium placeholder:text-slate-300 text-slate-700"
                placeholder="Mau ngerjain apa hari ini?"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={loading}
              />
           </div>
        </div>

        {/* Input Tanggal */}
        <div>
           <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1 mb-1 block">Tenggat Waktu</label>
           <div className="relative">
             <Calendar className="absolute left-4 top-3.5 text-slate-300" size={18} />
             <input
                type="date"
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl pl-12 pr-4 py-3 focus:outline-none focus:border-blue-400 focus:bg-white transition text-slate-600 font-medium cursor-pointer"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                disabled={loading}
             />
           </div>
        </div>

        <button 
          disabled={loading}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3.5 rounded-2xl font-bold text-lg shadow-lg shadow-blue-200 active:scale-[0.98] transition-all mt-2 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
        >
          {loading ? "Menyimpan..." : "Simpan Tugas ✨"}
        </button>
      </form>
    </div>
  );
}