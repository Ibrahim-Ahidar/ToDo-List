import TodoList from "./todoList/todoList";
import ThemeSwitcher from "./theme/theme";
import { AppContext } from "./context/myContext";
import { useEffect, useState } from "react";
import "./App.css";

function App({ currentThemeKey, onThemeChange }) {
  const [arrayTasks, setArrayTasks] = useState(() => {
    const stored = localStorage.getItem("tasks");
    return stored ? JSON.parse(stored) : [];
  });
  const [myFilteredArray, setMyFilteredArray] = useState(arrayTasks);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState("");
  const [val, setVal] = useState("");

  function handleDeleteTask(indexToRemove) {
    setArrayTasks((prev) => prev.filter((e, index) => index !== indexToRemove));
  }

  return (
    <>
      <ThemeSwitcher
        currentThemeKey={currentThemeKey}
        onThemeChange={onThemeChange}
      />
      <AppContext.Provider
        value={{
          arrayTasks,
          setArrayTasks,
          editOpen,
          setEditOpen,
          editIndex,
          setEditIndex,
          editValue,
          setEditValue,
          val,
          setVal,
          deleteOpen,
          setDeleteOpen,
          handleDeleteTask,
          myFilteredArray,
          setMyFilteredArray,
        }}
      >
        <TodoList />
      </AppContext.Provider>
    </>
  );
}

export default App;
