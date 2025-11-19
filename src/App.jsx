import { useState } from "react";
import { useThemeStore } from "./ThemeStore";
import { useModalStore } from "./ModalStore";
import { useTodoStore } from "./TodoStore";

function App() {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  const { isOpen, content, openModal, closeModal } = useModalStore();

  const { todos, addTodo, removeTodo } = useTodoStore();

  const [inputValue, setInputValue] = useState("");

  const handleAddTodo = () => {
    if (inputValue.trim() === "") return;
    addTodo(inputValue);
    setInputValue("");
  };

  return (
    <div className="p-8 space-y-6">
      <button
        className="bg-amber-500 text-white px-4 py-2 rounded"
        onClick={toggleTheme}
      >
        Toggle Theme
      </button>

      <p
        className={`${theme === "dark" ? "text-black" : "text-amber-300"} mt-2`}
      >
        Change Color
      </p>

      <button
        onClick={() => openModal(<p className="text-lg">Hello</p>)}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Open Modal
      </button>

      {isOpen && (
        <div className="bg-green-300 p-6 rounded-lg shadow-md w-fit mt-4">
          <div>{content}</div>
          <button
            onClick={closeModal}
            className="mt-4 bg-red-400 text-white px-3 py-1 rounded"
          >
            Close Modal
          </button>
        </div>
      )}

      <div className="space-x-3">
        <input
          type="text"
          className="border-2 border-orange-500 px-2 py-1 rounded"
          placeholder="Enter todo..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />

        <button
          onClick={handleAddTodo}
          className="bg-green-600 text-white px-3 py-1 rounded"
        >
          Add Todo
        </button>
      </div>

      <ul className="mt-4 space-y-2">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex items-center justify-between border px-3 py-2 rounded"
          >
            <span>{todo.text}</span>

            <button
              onClick={() => removeTodo(todo.id)}
              className="bg-red-500 text-white px-2 py-1 rounded"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
