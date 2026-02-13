import api from "../api/axios";
import { CheckCircle2, RotateCcw, Trash2, Calendar } from "lucide-react"; 

export default function TodoList({ todos, refreshTodos }) {
  
  const toggleTodo = async (id) => {
    try {
        // Pastikan URL backend sudah benar (/toggle)
        await api.put(`/todos/${id}/toggle`);
        refreshTodos();
    } catch (err) {
        console.error("Gagal toggle", err);
    }
  };

  const deleteTodo = async (id) => {
    try {
        await api.delete(`/todos/${id}`);
        refreshTodos();
    } catch (err) {
        console.error("Gagal hapus", err);
    }
  };

  return (
    <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/60 p-6 md:p-8 min-h-[500px] border-4 border-white relative">
      
      {/* Dekorasi Garis Putus-putus ala Buku */}
      <div className="absolute left-8 md:left-12 top-0 h-full border-r-2 border-dashed border-slate-200 hidden md:block"></div>

      <div className="flex items-center justify-between mb-8 md:pl-12">
        <h3 className="text-2xl font-extrabold text-slate-800 flex items-center gap-2">
           📝 Daftar Tugas
        </h3>
        <span className="bg-purple-100 text-purple-600 px-4 py-1.5 rounded-full text-sm font-bold shadow-sm">
           {todos.length} Items
        </span>
      </div>

      <div className="space-y-4 md:pl-12">
        {todos.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 opacity-60">
            <p className="text-6xl mb-4">💤</p>
            <p className="text-slate-500 font-bold">Belum ada tugas, santai dulu!</p>
          </div>
        ) : (
            todos.map((todo) => (
            <div
              key={todo._id}
              className={`group relative flex flex-col sm:flex-row sm:items-center justify-between p-5 rounded-3xl border-2 transition-all duration-300 ${
                todo.completed
                  ? "bg-slate-50 border-slate-100 opacity-70"
                  : "bg-white border-slate-100 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-50"
              }`}
            >
              {/* Kiri: Judul & Tanggal */}
              <div className="flex-1 mb-4 sm:mb-0 pr-4">
                <p
                  className={`font-bold text-lg leading-tight transition-all ${
                    todo.completed ? "text-slate-400 line-through decoration-2" : "text-slate-800"
                  }`}
                >
                  {todo.title}
                </p>

                {todo.dueDate && (
                  <div className={`flex items-center gap-1.5 mt-2 text-xs font-bold w-fit px-2.5 py-1 rounded-lg ${
                     todo.completed ? "bg-slate-100 text-slate-400" : "bg-orange-50 text-orange-500"
                  }`}>
                    <Calendar size={12} />
                    {new Date(todo.dueDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </div>
                )}
              </div>

              {/* Kanan: Tombol Aksi */}
              <div className="flex items-center gap-2 self-start sm:self-center">
                <button
                  onClick={() => toggleTodo(todo._id)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition shadow-sm active:scale-95 ${
                    todo.completed
                      ? "bg-yellow-100 text-yellow-600 hover:bg-yellow-200"
                      : "bg-green-100 text-green-600 hover:bg-green-200"
                  }`}
                >
                   {/* SPAN + KEY untuk mencegah error insertBefore */}
                   {todo.completed ? (
                    <span key="completed" className="flex items-center gap-1.5">
                        <RotateCcw size={14} /> Batal
                    </span>
                   ) : (
                    <span key="pending" className="flex items-center gap-1.5">
                        <CheckCircle2 size={14} /> Selesai
                    </span>
                   )}
                </button>

                <button
                  onClick={() => deleteTodo(todo._id)}
                  className="bg-red-50 text-red-500 hover:bg-red-100 hover:text-red-600 p-2.5 rounded-xl transition shadow-sm active:scale-95 border border-red-100"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}