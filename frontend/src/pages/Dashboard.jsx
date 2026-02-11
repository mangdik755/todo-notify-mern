import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";
import NotificationPanel from "../components/NotificationPanel";

export default function Dashboard() {
  const { user } = useContext(AuthContext);

  return (
    <div style={{ padding: 20 }}>
      <Navbar />
      <h2>Welcome, {user?.name}</h2>

      <TodoForm />
      <TodoList />
      <NotificationPanel />
    </div>
  );
}
