import { useState, useEffect } from "react";

function TodoApp() {
  // 1. Load initial todos from localStorage (or default to empty array [])
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("my_todos_list");
    return saved ? JSON.parse(saved) : [];
  });

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editId, setEditId] = useState(null);

  // 2. Automatically save todos to localStorage whenever `todos` changes
  useEffect(() => {
    localStorage.setItem("my_todos_list", JSON.stringify(todos));
  }, [todos]);

  // Add Todo
  const addTodo = () => {
    if (title.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      title: title,
      description: description,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setTitle("");
    setDescription("");
  };

  // Delete Todo
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Toggle Completed
  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Start Editing
  const editTodo = (todo) => {
    setTitle(todo.title);
    setDescription(todo.description || "");
    setEditId(todo.id);
  };

  // Update Todo
  const updateTodo = () => {
    if (title.trim() === "") return;

    setTodos(
      todos.map((todo) =>
        todo.id === editId
          ? { ...todo, title: title, description: description }
          : todo
      )
    );

    setTitle("");
    setDescription("");
    setEditId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId !== null) {
      updateTodo();
    } else {
      addTodo();
    }
  };

  return (
    <div className="p-5 border rounded-xl shadow-md bg-white max-w-md mx-auto space-y-4">
      <h1 className="text-xl font-bold text-gray-800">Todo App (LocalStorage)</h1>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-2">
        <input
          type="text"
          placeholder="Todo title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
        <input
          type="text"
          placeholder="Todo description (optional)..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="w-full bg-blue-500 text-white font-medium py-2 rounded hover:bg-blue-600 transition"
        >
          {editId !== null ? "Update Todo" : "Add Todo"}
        </button>
      </form>

      {/* Todo List */}
      <div className="space-y-2 pt-2">
        {todos.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-4">No todos saved yet.</p>
        ) : (
          todos.map((todo) => (
            <div
              key={todo.id}
              /* 🌟 Background color changes when completed 🌟 */
              className={`p-3 border rounded-lg flex justify-between items-center transition ${
                todo.completed
                  ? "bg-green-100 border-green-300"
                  : "bg-white border-gray-200"
              }`}
            >
              <div>
                <h3
                  className={`font-semibold ${
                    todo.completed ? "line-through text-gray-500" : "text-gray-800"
                  }`}
                >
                  {todo.title}
                </h3>
                {todo.description && (
                  <p
                    className={`text-xs ${
                      todo.completed ? "line-through text-gray-400" : "text-gray-600"
                    }`}
                  >
                    {todo.description}
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => toggleComplete(todo.id)}
                  className={`px-2 py-1 text-xs text-white rounded font-medium ${
                    todo.completed ? "bg-gray-500" : "bg-emerald-600 hover:bg-emerald-700"
                  }`}
                >
                  {todo.completed ? "Undo" : "Complete"}
                </button>

                <button
                  type="button"
                  onClick={() => editTodo(todo)}
                  className="bg-amber-500 hover:bg-amber-600 text-white px-2 py-1 text-xs rounded font-medium"
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => deleteTodo(todo.id)}
                  className="bg-rose-600 hover:bg-rose-700 text-white px-2 py-1 text-xs rounded font-medium"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default TodoApp;