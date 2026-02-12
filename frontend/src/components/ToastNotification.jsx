import { useEffect, useState, useContext } from "react";
import socket from "../socket";
import { AuthContext } from "../context/AuthContext";

export default function ToastNotification() {
  const { user } = useContext(AuthContext);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    if (!user?._id) return;

    const handleNotification = (newNotif) => {
      const toast = {
        id: newNotif._id || Date.now(),
        message: newNotif.message,
        createdAt: newNotif.createdAt || new Date().toISOString(),
      };

      setToasts((prev) => [toast, ...prev]);

      // auto hilang setelah 4 detik
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== toast.id));
      }, 4000);
    };

    socket.on("notification", handleNotification);

    return () => {
      socket.off("notification", handleNotification);
    };
  }, [user?._id]);

  return (
    <div
      style={{
        position: "fixed",
        top: 20,
        right: 20,
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          style={{
            background: "#111",
            color: "white",
            padding: "12px 16px",
            borderRadius: 10,
            minWidth: 250,
            maxWidth: 320,
            boxShadow: "0px 4px 12px rgba(0,0,0,0.3)",
            animation: "fadeIn 0.3s ease-in-out",
          }}
        >
          <p style={{ margin: 0, fontWeight: "600" }}>🔔 Notification</p>
          <p style={{ margin: "5px 0 0 0", fontSize: 14 }}>{toast.message}</p>
          <small style={{ color: "#aaa" }}>
            {new Date(toast.createdAt).toLocaleTimeString()}
          </small>
        </div>
      ))}
    </div>
  );
}
