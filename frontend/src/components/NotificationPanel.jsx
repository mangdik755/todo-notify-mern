import { useEffect, useState, useContext } from "react";
import api from "../api/axios";
import socket from "../socket";
import { AuthContext } from "../context/AuthContext";

export default function NotificationPanel() {
  const { user } = useContext(AuthContext);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const res = await api.get("/notifications");
      setNotifications(res.data);
    } catch (err) {
      console.log("Fetch notif error:", err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (id) => {
    try {
      await api.put(`/notifications/${id}/read`);

      setNotifications((prev) =>
        prev.map((notif) =>
          notif._id === id ? { ...notif, isRead: true } : notif
        )
      );
    } catch (err) {
      console.log("Mark as read error:", err.response?.data || err.message);
    }
  };

  const markAllAsRead = async () => {
    try {
      await api.put("/notifications/read-all");

      setNotifications((prev) =>
        prev.map((notif) => ({ ...notif, isRead: true }))
      );
    } catch (err) {
      console.log("Mark all as read error:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    if (!user?._id) return;

    fetchNotifications();

    socket.emit("join", user._id);
    console.log("FRONTEND join room:", user._id);

    const handleNotification = (newNotif) => {
      console.log("FRONTEND dapat notif:", newNotif);

      // langsung masuk ke atas list
      setNotifications((prev) => [newNotif, ...prev]);
    };

    socket.on("notification", handleNotification);

    return () => {
      socket.off("notification", handleNotification);
    };
  }, [user?._id]);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div
      style={{
        marginTop: 30,
        padding: 20,
        borderRadius: 10,
        border: "1px solid #ddd",
        background: "#fafafa",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 15,
        }}
      >
        <h3 style={{ margin: 0 }}>
          🔔 Notifications{" "}
          {unreadCount > 0 && (
            <span
              style={{
                background: "red",
                color: "white",
                padding: "2px 10px",
                borderRadius: 20,
                fontSize: 12,
                marginLeft: 10,
              }}
            >
              {unreadCount} unread
            </span>
          )}
        </h3>

        <button
          onClick={markAllAsRead}
          style={{
            background: "#333",
            color: "white",
            border: "none",
            padding: "8px 12px",
            borderRadius: 6,
            cursor: "pointer",
            fontSize: 13,
          }}
        >
          Mark all as read
        </button>
      </div>

      {loading ? (
        <p>Loading notifications...</p>
      ) : notifications.length === 0 ? (
        <p style={{ color: "gray" }}>No notifications</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {notifications.map((notif) => (
            <li
              key={notif._id}
              style={{
                padding: 12,
                marginBottom: 10,
                borderRadius: 8,
                background: notif.isRead ? "#fff" : "#e6f0ff",
                border: notif.isRead ? "1px solid #ddd" : "1px solid #3b82f6",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 10,
              }}
            >
              <div>
                <p style={{ margin: 0, fontWeight: notif.isRead ? "400" : "600" }}>
                  {notif.message}
                </p>
                <small style={{ color: "gray" }}>
                  {notif.createdAt
                    ? new Date(notif.createdAt).toLocaleString()
                    : "just now"}
                </small>
              </div>

              {!notif.isRead && (
                <button
                  onClick={() => markAsRead(notif._id)}
                  style={{
                    background: "#3b82f6",
                    color: "white",
                    border: "none",
                    padding: "6px 10px",
                    borderRadius: 6,
                    cursor: "pointer",
                    fontSize: 12,
                    whiteSpace: "nowrap",
                  }}
                >
                  Mark Read
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
