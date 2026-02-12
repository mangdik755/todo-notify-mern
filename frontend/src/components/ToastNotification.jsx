import { useEffect, useState, useContext } from "react";
import socket from "../socket";
import { AuthContext } from "../context/AuthContext";

export default function ToastNotification() {
  const { user } = useContext(AuthContext);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    if (!user?._id) return;

    const handleNotification = (newNotif) => {
      const toastId = newNotif._id || Date.now();

      const toast = {
        id: toastId,
        message: newNotif.message,
        createdAt: newNotif.createdAt || new Date().toISOString(),
      };

      setToasts((prev) => [toast, ...prev]);

      // auto remove setelah 5 detik
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== toastId));
      }, 5000);
    };

    socket.on("notification", handleNotification);

    return () => {
      socket.off("notification", handleNotification);
    };
  }, [user?._id]);

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <>
      {/* STYLE khusus toast */}
      <style>
        {`
          @keyframes slideIn {
            from {
              transform: translateX(120%);
              opacity: 0;
            }
            to {
              transform: translateX(0);
              opacity: 1;
            }
          }

          @keyframes fadeOut {
            from {
              opacity: 1;
            }
            to {
              opacity: 0;
            }
          }

          @keyframes progressBar {
            from {
              width: 100%;
            }
            to {
              width: 0%;
            }
          }
        `}
      </style>

      <div
        style={{
          position: "fixed",
          top: 20,
          right: 20,
          zIndex: 9999,
          display: "flex",
          flexDirection: "column",
          gap: 12,
          maxWidth: 340,
        }}
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            style={{
              background: "#111",
              color: "white",
              padding: "14px 16px",
              borderRadius: 14,
              boxShadow: "0px 6px 18px rgba(0,0,0,0.35)",
              overflow: "hidden",
              cursor: "pointer",
              animation: "slideIn 0.35s ease",
              position: "relative",
            }}
            onClick={() => removeToast(toast.id)}
          >
            {/* tombol close */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                removeToast(toast.id);
              }}
              style={{
                position: "absolute",
                top: 8,
                right: 10,
                background: "transparent",
                border: "none",
                color: "white",
                fontSize: 16,
                cursor: "pointer",
              }}
            >
              ✖
            </button>

            <p style={{ margin: 0, fontWeight: "700", fontSize: 14 }}>
              🔔 Notification
            </p>

            <p style={{ margin: "6px 0 0 0", fontSize: 14, color: "#e5e5e5" }}>
              {toast.message}
            </p>

            <small style={{ display: "block", marginTop: 6, color: "#aaa" }}>
              {new Date(toast.createdAt).toLocaleTimeString()}
            </small>

            {/* progress bar */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                height: 4,
                background: "#3b82f6",
                animation: "progressBar 5s linear forwards",
              }}
            />
          </div>
        ))}
      </div>
    </>
  );
}
