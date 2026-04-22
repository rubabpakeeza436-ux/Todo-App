import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");
  const [darkMode, setDarkMode] = useState(false);

  const addTodo = (todo) => {
    setTodos([...todos, { ...todo, id: Date.now(), completed: false }]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const filteredTodos = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  return (
    <div className={darkMode
      ? "min-h-screen bg-gray-950 text-white flex justify-center items-center p-6"
      : "min-h-screen bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 flex justify-center items-center p-6"
    }>

      <div className={darkMode
        ? "bg-gray-900 w-full max-w-md p-6 rounded-3xl shadow-2xl border border-gray-700"
        : "bg-white w-full max-w-md p-6 rounded-3xl shadow-2xl border border-gray-100"
      }>

        {/* HEADER */}
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-3xl font-bold">Todo App</h1>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-3 py-1 text-sm rounded-full bg-gray-200 text-black hover:bg-gray-300"
          >
            {darkMode ? "☀ Light" : "🌙 Dark"}
          </button>
        </div>

        <TodoForm addTodo={addTodo} darkMode={darkMode} />

        {/* FILTER BUTTONS */}
        <div className="flex justify-center gap-2 my-4">

          <button
            onClick={() => setFilter("all")}
            className={`px-3 py-1 rounded-full text-sm ${
              filter === "all"
                ? "bg-purple-500 text-white"
                : darkMode
                ? "bg-gray-800 text-white"
                : "bg-gray-200"
            }`}
          >
            All
          </button>

          <button
            onClick={() => setFilter("active")}
            className={`px-3 py-1 rounded-full text-sm ${
              filter === "active"
                ? "bg-blue-500 text-white"
                : darkMode
                ? "bg-gray-800 text-white"
                : "bg-gray-200"
            }`}
          >
            Active
          </button>

          <button
            onClick={() => setFilter("completed")}
            className={`px-3 py-1 rounded-full text-sm ${
              filter === "completed"
                ? "bg-green-500 text-white"
                : darkMode
                ? "bg-gray-800 text-white"
                : "bg-gray-200"
            }`}
          >
            Completed
          </button>

        </div>

        <TodoList
          todos={filteredTodos}
          deleteTodo={deleteTodo}
          toggleTodo={toggleTodo}
          darkMode={darkMode}
        />

      </div>
    </div>
  );
}

export default App;