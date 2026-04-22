import TodoItem from "./TodoItem";

function TodoList({ todos, deleteTodo, toggleTodo, darkMode }) {
  return (
    <div className="mt-5 space-y-3">

      {todos.length === 0 ? (
        <p className="text-center text-gray-400 mt-6">
          🎉 No tasks yet
        </p>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            deleteTodo={deleteTodo}
            toggleTodo={toggleTodo}
            darkMode={darkMode}
          />
        ))
      )}

    </div>
  );
}

export default TodoList;