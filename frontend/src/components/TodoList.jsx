import { useEffect, useState } from "react";
import api from "../api/axios";

export default function TodoList({ refreshTrigger }) {
  const [todos, setTodos] = useState([]);

  const fetchTodos = async () => {
    const res = await api.get("/todos");
    setTodos(res.data);
  };

  useEffect(() => {
    fetchTodos();
  }, [refreshTrigger]);

  const toggleTodo = async (id) => {
    await api.put(`/todos/${id}/toggle`);
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await api.delete(`/todos/${id}`);
    fetchTodos();
  };

  return (
    <div style={{ marginTop: 20 }}>
      <h3>Todo List</h3>

      {todos.map((todo) => (
        <div key={todo._id} style={{ marginBottom: 10 }}>
          <span
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
              marginRight: 10,
            }}
          >
            {todo.title}
          </span>

          <button onClick={() => toggleTodo(todo._id)}>
            {todo.completed ? "Undo" : "Done"}
          </button>

          <button onClick={() => deleteTodo(todo._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
