import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // Tambah state loading

  // 1. CEK LOGIN SAAT APLIKASI DIMULAI (REFRESH)
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false); // Selesai loading
  }, []);

  // 2. FUNGSI LOGIN (Simpan ke LocalStorage)
  const login = (userData, token) => {
    const userWithToken = { ...userData, token }; 
    setUser(userWithToken);
    localStorage.setItem("user", JSON.stringify(userWithToken));
  };

  // 3. FUNGSI LOGOUT (Hapus dari LocalStorage)
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    window.location.href = "/login"; // Paksa redirect ke login
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {!loading && children} {/* Tunggu loading selesai baru render aplikasi */}
    </AuthContext.Provider>
  );
};