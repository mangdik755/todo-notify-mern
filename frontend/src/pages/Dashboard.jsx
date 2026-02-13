import { useContext, useEffect, useState } from "react";
import { io } from "socket.io-client";
import NotificationPanel from "../components/NotificationPanel";
import Toast from "../components/Toast"; // Pastikan import component Toast yang baru
import { NotificationContext } from "../context/NotificationContext";
import { AuthContext } from "../context/AuthContext";
// Import Icon dari lucide-react
import { Calendar, Trash2, LogOut, Plus, CheckCircle2, RotateCcw } from "lucide-react"; 

import api, { setAuthToken } from "../utils/api";

const socket = io("http://localhost:5000");

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);

  const {
    notifications,
    setNotifications,
    addNotification,
    toasts,
    addToast,
    removeToast,
  } = useContext(NotificationContext);

  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");

  // --- 1. SET TOKEN GLOBAL ---
  useEffect(() => {
    if (user?.token) {
      setAuthToken(user.token);
    }
  }, [user]);

  // --- 2. FETCH DATA ---
  const fetchTodos = async () => {
    try {
      const res = await api.get("/todos");
      setTodos(res.data);
    } catch (err) {
      console.log("ERROR fetchTodos:", err);
      if (err.response?.status === 401) logout();
    }
  };

  const fetchNotifications = async () => {
    try {
      const res = await api.get("/notifications");
      setNotifications(res.data);
    } catch (err) {
      console.log("ERROR fetchNotifications:", err);
      if (err.response?.status === 401) logout();
    }
  };

  // --- 3. SOCKET & INITIAL LOAD ---
  useEffect(() => {
    if (!user?._id) return;

    fetchTodos();
    fetchNotifications();

    socket.emit("join", user._id);

    socket.on("notification", (notif) => {
      addNotification(notif);
      // Menampilkan notifikasi real-time ke Toast
      addToast({
        toastId: Date.now(),
        message: notif.message || "Ada notifikasi baru!",
      });
    });

    return () => {
      socket.off("notification");
    };
  }, [user]);

  // --- 4. ACTION HANDLERS ---

  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      await api.post("/todos", { title, dueDate });
      setTitle("");
      setDueDate("");
      fetchTodos();
      
      addToast({
        toastId: Date.now(),
        message: "Siap! Tugas baru berhasil ditambahkan 🚀",
      });

    } catch (err) {
      console.log("ERROR addTodo:", err);
      if (err.response?.status === 401) logout();
    }
  };

  // --- FIX: Logic Toggle dengan URL yang Benar & Penanganan Error ---
  const toggleTodo = async (id) => {
    try {
      // 1. Ambil data task saat ini (untuk cek status sebelum update)
      const currentTask = todos.find((t) => t._id === id);

      // 2. Panggil API (URL harus sesuai route backend: /toggle)
      await api.put(`/todos/${id}/toggle`);
      
      // 3. Refresh data
      fetchTodos();

      // 4. Munculkan notifikasi "Hore" jika tugas baru saja diselesaikan
      if (currentTask && !currentTask.completed) {
        addToast({
          toastId: Date.now(),
          message: `Hore! Tugas "${currentTask.title}" Selesai! 🥳`,
        });
      }

    } catch (err) {
      console.log("ERROR toggleTodo:", err);

      // Penanganan jika data "Hantu" (sudah dihapus di DB tapi masih ada di layar)
      if (err.response?.status === 404) {
        setTodos((prev) => prev.filter((t) => t._id !== id));
        addToast({
            toastId: Date.now(),
            message: "Data tugas sudah tidak ada, list diperbarui 🔄",
        });
      } else if (err.response?.status === 401) {
        logout();
      }
    }
  };

  const deleteTodo = async (id) => {
    try {
      await api.delete(`/todos/${id}`);
      fetchTodos();
    } catch (err) {
      console.log("ERROR deleteTodo:", err);
      if (err.response?.status === 401) logout();
    }
  };

  // --- 5. RENDER UI ---
  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8 relative font-sans overflow-x-hidden">
      
      {/* Background Decor */}
      <div className="fixed top-0 left-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="fixed top-0 right-0 w-96 h-96 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-1000"></div>

      {/* TOAST CONTAINER (FIXED: Props message & onClick) */}
      <div className="fixed top-5 right-5 z-[100] w-full max-w-sm space-y-3 pointer-events-none">
        <div className="flex flex-col gap-3 items-end w-full">
            {toasts.map((notif) => (
              <Toast
                key={notif.toastId}
                message={notif.message} 
                onClose={() => removeToast(notif.toastId)}
              />
            ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4 bg-white/70 backdrop-blur-md p-6 rounded-[2rem] border border-white shadow-sm ring-1 ring-slate-100">
          <div>
            <h1 className="text-3xl font-black text-slate-800 tracking-tight flex items-center gap-2">
              <span className="text-4xl">👋</span> Hai, {user?.name || "Teman"}!
            </h1>
            <p className="text-slate-500 font-medium mt-1 ml-1">
              Semangat! Ada <span className="text-blue-600 font-bold">{todos.filter(t => !t.completed).length} tugas</span> lagi nih.
            </p>
          </div>

          <button
              onClick={logout}
              className="bg-white hover:bg-red-50 text-slate-600 hover:text-red-500 px-5 py-3 rounded-2xl font-bold transition border border-slate-200 shadow-sm flex items-center gap-2 group"
            >
              <LogOut size={18} className="group-hover:-translate-x-1 transition-transform" />
              <span>Keluar</span>
            </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: INPUT & NOTIFICATION LIST */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* ADD TODO FORM */}
            <div className="bg-white rounded-[2rem] shadow-xl shadow-blue-100/50 p-6 border-4 border-white relative overflow-hidden group hover:border-blue-100 transition-colors">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400"></div>
              
              <h2 className="text-xl font-extrabold text-slate-800 mb-5 flex items-center gap-2">
                <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                    <Plus size={20} strokeWidth={3} />
                </div>
                Tugas Baru
              </h2>

              <form onSubmit={handleAddTodo} className="flex flex-col gap-4">
                <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1 mb-1 block">Judul Tugas</label>
                    <input
                    type="text"
                    placeholder="Contoh: PR Matematika..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-3 focus:outline-none focus:border-blue-400 focus:bg-white transition font-medium placeholder:text-slate-300 text-slate-700"
                    />
                </div>

                <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1 mb-1 block">Tenggat Waktu</label>
                    <div className="relative">
                        <Calendar className="absolute left-4 top-3.5 text-slate-400" size={18} />
                        <input
                        type="date"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl pl-12 pr-4 py-3 focus:outline-none focus:border-blue-400 focus:bg-white transition text-slate-600 font-medium"
                        />
                    </div>
                </div>

                <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3.5 rounded-2xl font-bold text-lg shadow-lg shadow-blue-200 active:scale-[0.98] transition-all mt-2">
                  Simpan Tugas ✨
                </button>
              </form>
            </div>

             <NotificationPanel notifications={notifications} />
          </div>

          {/* RIGHT: TODO LIST */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/60 p-6 md:p-8 min-h-[600px] border-4 border-white relative">
             
             {/* Garis Buku */}
             <div className="absolute left-8 md:left-12 top-0 h-full border-r-2 border-dashed border-slate-200 hidden md:block"></div>

              <div className="flex items-center justify-between mb-8 md:pl-12">
                <h2 className="text-2xl font-extrabold text-slate-800 flex items-center gap-2">
                    📝 Daftar Tugas
                </h2>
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
                      {/* TEXT CONTENT */}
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

                      {/* BUTTONS (Side by Side) */}
                      <div className="flex items-center gap-2 self-start sm:self-center">
                        
                        {/* --- FIX: Menggunakan <span> dengan key untuk mencegah React Error 'insertBefore' --- */}
                        <button
                          onClick={() => toggleTodo(todo._id)}
                          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition shadow-sm active:scale-95 ${
                            todo.completed
                              ? "bg-yellow-100 text-yellow-600 hover:bg-yellow-200"
                              : "bg-green-100 text-green-600 hover:bg-green-200"
                          }`}
                        >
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
                          title="Hapus"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}