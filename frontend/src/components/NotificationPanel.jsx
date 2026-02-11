import { useEffect, useState } from "react";
import api from "../api/axios";

export default function NotificationPanel() {
  const [notifications, setNotifications] = useState([]);

  const fetchNotifications = async () => {
    const res = await api.get("/notifications");
    setNotifications(res.data);
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const markRead = async (id) => {
    await api.put(`/notifications/${id}/read`);
    fetchNotifications();
  };

  const markAllRead = async () => {
    await api.put("/notifications/read-all");
    fetchNotifications();
  };

  return (
    <div>
      <h3>Notifications</h3>
      <button onClick={markAllRead}>Mark all as read</button>

      {notifications.map((n) => (
        <div
          key={n._id}
          style={{
            marginTop: 10,
            padding: 10,
            border: "1px solid black",
            background: n.isRead ? "#eee" : "white",
          }}
        >
          <p>{n.message}</p>
          <small>{new Date(n.createdAt).toLocaleString()}</small>
          <br />
          {!n.isRead && <button onClick={() => markRead(n._id)}>Read</button>}
        </div>
      ))}
    </div>
  );
}
