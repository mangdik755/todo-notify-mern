import { useState } from "react";
import api from "../api/axios";

export default function TodoForm({ onAdded }) {
  const [title, setTitle] = useState("");
  const [msg, setMsg] = useState("");

  const handleAdd = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      return setMsg("Todo tidak boleh kosong");
    }

    try {
      await api.post("/todos", { title });

      setTitle("");
      setMsg("");

      if (onAdded) onAdded();
    } catch (err) {
      setMsg(err.response?.data?.message || "Gagal menambah todo");
    }
  };

  return (
    <div>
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
