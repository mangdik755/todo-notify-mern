import { useContext, useEffect, useState } from "react";
import { io } from "socket.io-client";
import NotificationPanel from "../components/NotificationPanel";
import ToastNotification from "../components/ToastNotification";
import { NotificationContext } from "../context/NotificationContext";
import { AuthContext } from "../context/AuthContext";
import { Bell } from "lucide-react";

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

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  // SET TOKEN GLOBAL UNTUK API
  useEffect(() => {
    if (user?.token) {
      setAuthToken(user.token);
    } else {
      console.log("TOKEN TIDAK ADA DI USER:", user);
    }
  }, [user]);

  // fetch todos
  const fetchTodos = async () => {
    try {
      const res = await api.get("/todos");
      setTodos(res.data);
    } catch (err) {
      console.log("ERROR fetchTodos:", err.response?.data || err.message);

      if (err.response?.status === 401) {
        logout();
      }
    }
  };

  // fetch notifications
  const fetchNotifications = async () => {
    try {
      const res = await api.get("/notifications");
      setNotifications(res.data);
    } catch (err) {
      console.log(
        "ERROR fetchNotifications:",
        err.response?.data || err.message
      );

      if (err.response?.status === 401) {
        logout();
      }
    }
  };

  useEffect(() => {
    if (!user?._id) return;

    fetchTodos();
    fetchNotifications();

    // join socket room
    socket.emit("join", user._id);
    console.log("FRONTEND join room:", user._id);

    socket.on("notification", (notif) => {
      console.log("FRONTEND dapat notif:", notif);

      addNotification(notif);
      addToast(notif);
    });

    return () => {
      socket.off("notification");
    };
  }, [user]);

  // add todo
  const handleAddTodo = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    try {
      await api.post("/todos", { title, dueDate });

      setTitle("");
      setDueDate("");
      fetchTodos();
    } catch (err) {
      console.log("ERROR addTodo:", err.response?.data || err.message);

      if (err.response?.status === 401) {
        logout();
      }
    }
  };

  // toggle todo
  const toggleTodo = async (id) => {
    try {
      await api.put(`/todos/${id}`);
      fetchTodos();
    } catch (err) {
      console.log("ERROR toggleTodo:", err.response?.data || err.message);

      if (err.response?.status === 401) {
        logout();
      }
    }
  };

  // delete todo
  const deleteTodo = async (id) => {
    try {
      await api.delete(`/todos/${id}`);
      fetchTodos();
    } catch (err) {
      console.log("ERROR deleteTodo:", err.response?.data || err.message);

      if (err.response?.status === 401) {
        logout();
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 relative">
      {/* TOAST AREA */}
      <div className="fixed top-5 right-5 z-50 space-y-3">
        {toasts.map((notif) => (
          <ToastNotification
            key={notif.toastId}
            notif={notif}
            onClose={() => removeToast(notif.toastId)}
          />
        ))}
      </div>

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-extrabold text-gray-900">
          📌 Dashboard Todo
        </h1>

        <div className="flex items-center gap-4">
          {/* Notification Badge */}
          <div className="relative">
            <Bell className="text-gray-700" size={28} />
            {unreadCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {unreadCount}
              </span>
            )}
          </div>

          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl font-semibold transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* NOTIFICATION PANEL TOP */}
      <div className="mb-6">
        <NotificationPanel notifications={notifications} />
      </div>

      {/* ADD TODO */}
      <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-200 mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">
          ➕ Add New Task
        </h2>

        <form onSubmit={handleAddTodo} className="flex gap-3 flex-wrap">
          <input
            type="text"
            placeholder="Enter task title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 min-w-[200px] border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl font-semibold transition">
            Add
          </button>
        </form>
      </div>

      {/* TODO LIST */}
      <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-200">
        <h2 className="text-lg font-bold text-gray-900 mb-4">📋 Your Tasks</h2>

        {todos.length === 0 ? (
          <p className="text-gray-500 text-sm">No tasks yet...</p>
        ) : (
          <div className="space-y-3">
            {todos.map((todo) => (
              <div
                key={todo._id}
                className="flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:bg-gray-50 transition"
              >
                <div>
                  <p
                    className={`font-semibold ${
                      todo.completed
                        ? "line-through text-gray-400"
                        : "text-gray-800"
                    }`}
                  >
                    {todo.title}
                  </p>

                  {todo.dueDate && (
                    <p className="text-xs text-gray-500 mt-1">
                      Due: {new Date(todo.dueDate).toLocaleDateString()}
                    </p>
                  )}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => toggleTodo(todo._id)}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                      todo.completed
                        ? "bg-yellow-400 hover:bg-yellow-500 text-white"
                        : "bg-green-500 hover:bg-green-600 text-white"
                    }`}
                  >
                    {todo.completed ? "Undo" : "Done"}
                  </button>

                  <button
                    onClick={() => deleteTodo(todo._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl text-sm font-semibold transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
