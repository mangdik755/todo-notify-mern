import { useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";

import Navbar from "../components/Navbar";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";
import NotificationPanel from "../components/NotificationPanel";
import ToastNotification from "../components/ToastNotification";

import socket from "../socket";

export default function Dashboard() {
  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (!user?._id) return;

    socket.emit("join", user._id);
    console.log("JOIN ROOM (Dashboard):", user._id);
  }, [user?._id]);

  return (
    <div style={{ padding: 20 }}>
      <ToastNotification />

      <Navbar />
      <h2>Welcome, {user?.name}</h2>

      <TodoForm />
      <TodoList />

      <NotificationPanel />
    </div>
  );
}
