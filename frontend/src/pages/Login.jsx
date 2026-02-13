import { useState, useContext } from "react";
import api from "../api/axios";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setMsg("");

    try {
      const res = await api.post("/auth/login", { email, password });
      login(res.data.user, res.data.token);
      navigate("/dashboard");
    } catch (err) {
      setMsg(err.response?.data?.message || "Login gagal");
    }
  };

  return (
    // Background menggunakan gradasi biru langit yang cerah
    <div className="min-h-screen flex justify-center items-center px-4 bg-gradient-to-br from-blue-50 via-white to-sky-100">
      {/* Card dengan shadow yang lembut dan border tebal khas desain modern-playful */}
      <div className="w-full max-w-md bg-white shadow-2xl shadow-blue-100 rounded-[2.5rem] p-10 border-4 border-white relative overflow-hidden">
        
        {/* Aksen dekoratif lingkaran kecil khas desain sekolah/stationery */}
        <div className="absolute -top-6 -right-6 w-24 h-24 bg-yellow-200 rounded-full opacity-50"></div>
        
        <div className="relative">
          <h2 className="text-3xl font-extrabold text-sky-900 mb-2">Selamat Datang! 👋</h2>
          <p className="text-sm text-sky-600/70 mb-8 font-medium">
            Yuk, masuk buat lanjutin tugas sekolahmu hari ini.
          </p>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="text-sm font-bold text-sky-800 ml-1">Email</label>
              <input
                className="w-full mt-1.5 px-5 py-3 bg-sky-50 border-2 border-sky-100 rounded-2xl focus:outline-none focus:border-sky-400 focus:ring-4 focus:ring-sky-100 transition-all placeholder:text-sky-300"
                placeholder="nama@sekolah.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="text-sm font-bold text-sky-800 ml-1">Password</label>
              <input
                type="password"
                className="w-full mt-1.5 px-5 py-3 bg-sky-50 border-2 border-sky-100 rounded-2xl focus:outline-none focus:border-sky-400 focus:ring-4 focus:ring-sky-100 transition-all placeholder:text-sky-300"
                placeholder="Ketik password rahasiamu"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {msg && (
              <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-xl border border-red-100 animate-pulse">
                <span>⚠️</span> {msg}
              </div>
            )}

            <button className="w-full bg-sky-500 hover:bg-sky-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-sky-200 active:scale-[0.98] transition-all duration-200">
              Masuk Sekarang
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-sky-50 text-center">
            <p className="text-sm text-sky-700">
              Baru bergabung?{" "}
              <Link className="text-orange-500 font-bold hover:underline" to="/register">
                Daftar Akun
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}