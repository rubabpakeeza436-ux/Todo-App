import { useState } from "react";

function TodoForm({ addTodo, darkMode }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    addTodo({ text });
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">

      <input
        className={`flex-1 p-3 rounded-xl border focus:outline-none focus:ring-2 ${
          darkMode
            ? "bg-gray-800 text-white border-gray-700 focus:ring-purple-400"
            : "bg-white text-black border-gray-200 focus:ring-purple-400"
        }`}
        placeholder="Enter task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 rounded-xl transition">
        Add
      </button>

    </form>
  );
}

export default TodoForm;