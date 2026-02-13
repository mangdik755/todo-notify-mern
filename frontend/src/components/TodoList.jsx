import api from "../api/axios";

export default function TodoList({ todos, refreshTodos }) {
  const toggleTodo = async (id) => {
    await api.put(`/todos/${id}/toggle`);
    refreshTodos();
  };

  const deleteTodo = async (id) => {
    await api.delete(`/todos/${id}`);
    refreshTodos();
  };

  return (
    <div className="bg-white shadow-sm border border-gray-200 rounded-2xl p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-4">Daftar Tugas</h3>

      {todos.length === 0 ? (
        <p className="text-gray-500 text-sm">Belum ada tugas.</p>
      ) : (
        <div className="space-y-3">
          {todos.map((todo) => (
            <div
              key={todo._id}
              className="flex justify-between items-center border rounded-xl p-4 hover:bg-gray-50 transition"
            >
              <div>
                <p
                  className={`font-semibold ${
                    todo.completed ? "line-through text-gray-400" : ""
                  }`}
                >
                  {todo.title}
                </p>

                {todo.dueDate && (
                  <p className="text-xs text-gray-500">
                    Deadline: {new Date(todo.dueDate).toLocaleDateString()}
                  </p>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => toggleTodo(todo._id)}
                  className={`px-3 py-1 rounded-lg text-sm font-semibold transition ${
                    todo.completed
                      ? "bg-yellow-500 hover:bg-yellow-600 text-white"
                      : "bg-green-500 hover:bg-green-600 text-white"
                  }`}
                >
                  {todo.completed ? "Undo" : "Done"}
                </button>

                <button
                  onClick={() => deleteTodo(todo._id)}
                  className="px-3 py-1 rounded-lg text-sm font-semibold bg-red-500 hover:bg-red-600 text-white transition"
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
