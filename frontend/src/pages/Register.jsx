import { useState } from "react";
import api from "../api/axios";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setMsg("");

    try {
      await api.post("/auth/register", { name, email, password });

      setMsg("Register berhasil, silahkan login...");
      setTimeout(() => navigate("/login"), 1200);
    } catch (err) {
      setMsg(err.response?.data?.message || "Register gagal");
    }
  };

  return (
    // Background gradient yang sedikit berbeda (ada sentuhan hijau mint lembut)
    <div className="min-h-screen flex justify-center items-center px-4 bg-gradient-to-br from-green-50 via-white to-blue-50">
      {/* Card Wrapper */}
      <div className="w-full max-w-md bg-white shadow-2xl shadow-green-100 rounded-[2.5rem] p-10 border-4 border-white relative overflow-hidden">
        
        {/* Dekorasi lingkaran Pink di kiri atas */}
        <div className="absolute -top-6 -left-6 w-24 h-24 bg-pink-200 rounded-full opacity-50 blur-xl"></div>
        {/* Dekorasi lingkaran Hijau di kanan bawah */}
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-green-200 rounded-full opacity-40 blur-2xl"></div>

        <div className="relative">
          <h2 className="text-3xl font-extrabold text-slate-800 mb-2">Buat Akun Baru 🚀</h2>
          <p className="text-sm text-slate-500 mb-8 font-medium">
            Gabung sekarang dan atur tugas sekolahmu jadi lebih rapi!
          </p>

          <form onSubmit={handleRegister} className="space-y-5">
            <div>
              <label className="text-sm font-bold text-slate-700 ml-1">Nama Panggilan</label>
              <input
                className="w-full mt-1.5 px-5 py-3 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:outline-none focus:border-green-400 focus:ring-4 focus:ring-green-100 transition-all placeholder:text-slate-300"
                placeholder="Siapa namamu?"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div>
              <label className="text-sm font-bold text-slate-700 ml-1">Email</label>
              <input
                className="w-full mt-1.5 px-5 py-3 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:outline-none focus:border-green-400 focus:ring-4 focus:ring-green-100 transition-all placeholder:text-slate-300"
                placeholder="nama@sekolah.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="text-sm font-bold text-slate-700 ml-1">Password</label>
              <input
                type="password"
                className="w-full mt-1.5 px-5 py-3 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:outline-none focus:border-green-400 focus:ring-4 focus:ring-green-100 transition-all placeholder:text-slate-300"
                placeholder="Minimal 6 karakter ya"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {msg && (
              // Mengubah style alert agar lebih soft dan rounded
              <div className={`flex items-center gap-2 text-sm p-3 rounded-xl border animate-pulse ${
                msg.includes("berhasil") 
                  ? "bg-green-50 text-green-700 border-green-200" 
                  : "bg-red-50 text-red-600 border-red-100"
              }`}>
                 {msg.includes("berhasil") ? "✅" : "⚠️"} {msg}
              </div>
            )}

            <button className="w-full bg-green-500 hover:bg-green-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-green-200 active:scale-[0.98] transition-all duration-200">
              Daftar Sekarang
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-50 text-center">
            <p className="text-sm text-slate-600">
              Sudah punya akun?{" "}
              <Link className="text-blue-500 font-bold hover:underline" to="/login">
                Login disini
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}