import { useState } from "react";
import api from "../api/axios";

export default function TodoForm({ refreshTodos }) {
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    await api.post("/todos", { title, dueDate });

    setTitle("");
    setDueDate("");

    refreshTodos();
  };

  return (
    <div className="bg-white shadow-sm border border-gray-200 rounded-2xl p-6 mb-6">
      <h3 className="text-lg font-bold text-gray-800 mb-4">Tambah Tugas</h3>

      <form onSubmit={handleSubmit} className="grid md:grid-cols-3 gap-4">
        <input
          className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Judul tugas..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="date"
          className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <button className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition px-4 py-2">
          + Tambah
        </button>
      </form>
    </div>
  );
}
