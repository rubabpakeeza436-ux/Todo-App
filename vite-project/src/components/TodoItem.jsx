function TodoItem({ todo, deleteTodo, toggleTodo, darkMode }) {
  return (
    <div className={darkMode
      ? "flex justify-between items-center p-4 bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition"
      : "flex justify-between items-center p-4 bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition"
    }>

      <div onClick={() => toggleTodo(todo.id)} className="cursor-pointer flex-1">
        <p className={todo.completed ? "line-through text-gray-400" : ""}>
          {todo.text}
        </p>
      </div>

      <button
        onClick={() => deleteTodo(todo.id)}
        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm"
      >
        Delete
      </button>

    </div>
  );
}

export default TodoItem;