import { useEffect, useState } from "react";
import api from "../api/axios";

export default function NotificationPanel({ refreshTrigger }) {
  const [notifications, setNotifications] = useState([]);

  const fetchNotifications = async () => {
    const res = await api.get("/notifications");
    setNotifications(res.data);
  };

  useEffect(() => {
    fetchNotifications();
  }, [refreshTrigger]);

  const markAsRead = async (id) => {
    await api.put(`/notifications/${id}/read`);
    fetchNotifications();
  };

  const markAllAsRead = async () => {
    await api.put(`/notifications/read-all`);
    fetchNotifications();
  };

  return (
    <div style={{ marginTop: 20 }}>
      <h3>Notifications</h3>

      <button onClick={markAllAsRead}>Mark all as read</button>

      {notifications.map((notif) => (
        <div
          key={notif._id}
          style={{
            border: "1px solid gray",
            padding: 10,
            marginTop: 10,
            backgroundColor: notif.isRead ? "#eee" : "#fff",
          }}
        >
          <p>{notif.message}</p>
          <small>{new Date(notif.createdAt).toLocaleString()}</small>
          <br />
          {!notif.isRead && (
            <button onClick={() => markAsRead(notif._id)}>Read</button>
          )}
        </div>
      ))}
    </div>
  );
}
