import { useState } from "react";

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [todoText, setTodoText] = useState("");
  const [editId, setEditId] = useState(null);

  // Add Todo
  const addTodo = () => {
    if (todoText.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: todoText,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setTodoText("");
  };

  // Delete Todo
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Mark as Completed
  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // Start Editing
  const editTodo = (todo) => {
    setTodoText(todo.text);
    setEditId(todo.id);
  };

  // Save Edited Todo
  const updateTodo = () => {
    if (todoText.trim() === "") return;

    setTodos(
      todos.map((todo) =>
        todo.id === editId
          ? { ...todo, text: todoText }
          : todo
      )
    );

    setTodoText("");
    setEditId(null);
  };

  // Handle Add / Update
  const handleSubmit = () => {
    if (editId !== null) {
      updateTodo();
    } else {
      addTodo();
    }
  };

  return (
    <div className="p-4 border rounded shadow-md bg-white max-w-md">
      <h1 className="text-xl font-bold mb-3">Todo App</h1>

      {/* Input */}
       <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Enter a todo..."
          value={todoText}
          onChange={(e) => setTodoText(e.target.value)}
          className="border p-2 rounded flex-1"
        />
        <button
          onClick={handleSubmit}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          {editId !== null ? "Update" : "Add"}
        </button>
      </div>


      {/* Todo List */}
      <div className="space-y-2">
        {todos.map((todo) => (
          <div
            key={todo.id}
            // Background color change 
            className={`p-3 border rounded flex justify-between items-center ${
              todo.completed ? "bg-green-100 border-green-300" : "bg-white border-gray-200"
            }`}
          >
            <span
              className={todo.completed ? "line-through text-gray-500" : "text-gray-800 font-medium"}
            >
              {todo.text}
            </span>
<div className="flex gap-2">
            <button onClick={() => toggleComplete(todo.id)}>
              {todo.completed ? "Undo" : "Complete"}
            </button>

            <button onClick={() => editTodo(todo)}>
              Edit
            </button>

            <button onClick={() => deleteTodo(todo.id)}>
              Delete
            </button>
          </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TodoApp;