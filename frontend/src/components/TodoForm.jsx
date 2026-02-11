import { useState } from "react";
import api from "../api/axios";

export default function TodoForm() {
  const [title, setTitle] = useState("");
  const [msg, setMsg] = useState("");

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await api.post("/todos", { title });
      setTitle("");
      setMsg("Todo added!");
      window.location.reload();
    } catch (err) {
      setMsg(err.response?.data?.message || "Failed add todo");
    }
  };

  return (
    <div style={{ marginBottom: 20 }}>
      <h3>Add Todo</h3>
      <form onSubmit={handleAdd}>
        <input
          placeholder="Todo title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>
      <p>{msg}</p>
    </div>
  );
}
